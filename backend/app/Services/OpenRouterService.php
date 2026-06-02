<?php
namespace App\Services;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
class OpenRouterService
{
    private string $apiKey;
    private string $apiUrl = 'https://openrouter.ai/api/v1/chat/completions';
    private string $model;
    private int $timeout = 60;
    private int $maxTokens = 1024;
    private ?string $contextData = null;

    public function __construct()
    {
        $this->apiKey = config('services.openrouter.api_key');
        $this->model = config('services.openrouter.model', 'openai/gpt-oss-120b:free');
    }

    public function setContextData(string $data): self
    {
        $this->contextData = $data;
        return $this;
    }

    public function chat(array $messages): string
    {
        if (empty($this->apiKey)) {
            throw new \RuntimeException('OpenRouter API key is not configured.');
        }

        $systemContent = 'You are a helpful customer support assistant for an e-commerce website. '
            . 'Respond concisely and professionally in the same language as the user. '
            . 'You help with product inquiries, orders, shipping, returns, and general questions.';

        if ($this->contextData) {
            $systemContent .= "\n\nHere is the current store data you MUST use to answer product questions:\n\n"
                . $this->contextData;
        }

        $systemPrompt = [
            'role' => 'system',
            'content' => $systemContent,
        ];

        $payload = [
            'model' => $this->model,
            'messages' => array_merge([$systemPrompt], $messages),
            'max_tokens' => $this->maxTokens,
            'temperature' => 0.7,
            'stream' => false,
        ];

        try {
            $response = Http::timeout($this->timeout)
                ->withOptions([
                    'verify' => base_path('cacert.pem'),
                    'debug' => false,
                ])
                ->withHeaders([
                    'Authorization' => 'Bearer ' . $this->apiKey,
                    'Content-Type' => 'application/json',
                    'HTTP-Referer' => config('app.url'),
                    'X-Title' => config('app.name'),
                ])
                ->post($this->apiUrl, $payload);

            if ($response->failed()) {
                $errorBody = $response->body();
                Log::error('OpenRouter API error', [
                    'status' => $response->status(),
                    'body' => $errorBody,
                ]);

                $errorData = $response->json();
                $errorMessage = $errorData['error']['message'] ?? 'Unknown API error';

                throw new \RuntimeException("OpenRouter API error: {$errorMessage}");
            }

            $data = $response->json();
            $content = $data['choices'][0]['message']['content'] ?? null;

            if ($content === null) {
                throw new \RuntimeException('Invalid response from OpenRouter: missing content');
            }

            return $content;

        } catch (\Illuminate\Http\Client\ConnectionException $e) {
            Log::error('OpenRouter connection failed', ['error' => $e->getMessage()]);
            throw new \RuntimeException('Unable to connect to AI service. Please try again later.');
        }
    }

    public function getModel(): string
    {
        return $this->model;
    }
}
