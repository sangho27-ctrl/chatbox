<?php

namespace App\Http\Controllers\Api;

use App\Http\Requests\Chat\SendMessageRequest;
use App\Models\Category;
use App\Models\ChatMessage;
use App\Models\Product;
use App\Services\OpenRouterService;
use Exception;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ChatController extends BaseController
{
    protected $openRouter;

    public function __construct(OpenRouterService $openRouter)
    {
        $this->openRouter = $openRouter;
    }

    private function buildStoreContext(): string
    {
        $categories = Category::all();
        $products = Product::with('category')->orderBy('price')->get();

        $text = "=== STORE CATALOG ===\n\n";

        $text .= "CATEGORIES:\n";
        foreach ($categories as $cat) {
            $text .= "- {$cat->name}: {$cat->description}\n";
        }

        $text .= "\nPRODUCTS:\n";
        foreach ($products as $p) {
            $catName = $p->category ? $p->category->name : 'Uncategorized';
            $text .= "- {$p->name} | \${$p->price} | Stock: {$p->stock} | Category: {$catName}\n";
            if ($p->description) {
                $text .= "  Description: {$p->description}\n";
            }
        }

        $minPrice = $products->min('price');
        $maxPrice = $products->max('price');
    
        $text .= "\n=== PRICE RANGE: \${$minPrice} - \${$maxPrice} ===\n";
        $text .= "=== TOTAL PRODUCTS: {$products->count()} ===\n";

        return $text;
    }

    public function send(SendMessageRequest $request): JsonResponse
    {
        try {
            $user = $request->user();
            $message = $request->input('message');

            $history = ChatMessage::where('user_id', $user->id)
                ->orderBy('created_at', 'asc')
                ->get()
                ->map(function ($msg) {
                    return [
                        'role' => $msg->role,
                        'content' => $msg->content,
                    ];
                });

            $history->push([
                'role' => 'user',
                'content' => $message,
            ]);

            $context = $this->buildStoreContext();

            $response = $this->openRouter
                ->setContextData($context)
                ->chat($history->toArray());

            DB::transaction(function () use ($user, $message, $response, &$botMessage) {
                ChatMessage::create([
                    'user_id' => $user->id,
                    'content' => $message,
                    'role' => 'user',
                ]);

                $botMessage = ChatMessage::create([
                    'user_id' => $user->id,
                    'content' => $response,
                    'role' => 'assistant',
                    'model' => $this->openRouter->getModel(),
                ]);
            });

            return $this->successResponse([
                'bot_response' => [
                    'id' => $botMessage->id,
                    'content' => $botMessage->content,
                    'role' => $botMessage->role,
                    'model' => $botMessage->model,
                    'created_at' => $botMessage->created_at,
                ],
            ], 'Message sent successfully');
        } catch (Exception $e) {
            return $this->errorResponse(
                'Failed to send message',
                ['error' => $e->getMessage()],
                500
            );
        }
    }

    public function history(Request $request): JsonResponse
    {
        try {
            $messages = ChatMessage::where('user_id', $request->user()->id)
                ->orderBy('created_at', 'asc')
                ->get()
                ->map(function ($msg) {
                    return [
                        'id' => $msg->id,
                        'content' => $msg->content,
                        'role' => $msg->role,
                        'model' => $msg->model,
                        'created_at' => $msg->created_at,
                    ];
                });

            return $this->successResponse($messages->values(), 'Chat history retrieved');
        } catch (Exception $e) {
            return $this->errorResponse(
                'Failed to retrieve chat history',
                ['error' => $e->getMessage()],
                500
            );
        }
    }

    public function clear(Request $request): JsonResponse
    {
        try {
            ChatMessage::where('user_id', $request->user()->id)->delete();

            return $this->successResponse(null, 'Chat history cleared');
        } catch (Exception $e) {
            return $this->errorResponse(
                'Failed to clear chat history',
                ['error' => $e->getMessage()],
                500
            );
        }
    }
}
