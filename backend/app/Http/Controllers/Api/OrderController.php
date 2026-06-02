<?php

namespace App\Http\Controllers\Api;

use App\Http\Requests\Orders\StoreOrderRequest;
use App\Http\Resources\OrderResource;
use App\Services\OrderService;
use Exception;
use Illuminate\Http\Request;

class OrderController extends BaseController
{
    protected OrderService $orderService;

    public function __construct(OrderService $orderService)
    {
        $this->orderService = $orderService;
    }

    public function index(Request $request)
    {
        try {
            $page = $request->get('page', 1);
            $perPage = $request->get('per_page', 15);
            $userId = $request->get('user_id');

            $data = $this->orderService->getAllOrders($userId, $page, $perPage);
            return $this->paginatedResponse(
                OrderResource::collection($data['orders']),
                $data['pagination'],
                'Orders retrieved successfully'
            );
        } catch (Exception $e) {
            return $this->errorResponse('Failed to retrieve orders', ['error' => $e->getMessage()], 400);
        }
    }

    public function show($id)
    {
        try {
            $order = $this->orderService->getOrder($id);
            if (!$order) {
                return $this->errorResponse('Order not found', [], 404);
            }
            return $this->successResponse(
                new OrderResource($order),
                'Order retrieved successfully'
            );
        } catch (Exception $e) {
            return $this->errorResponse('Failed to retrieve order', ['error' => $e->getMessage()], 400);
        }
    }

    public function store(StoreOrderRequest $request)
    {
        try {
            $order = $this->orderService->createOrder($request->validated(), auth()->id());
            return $this->successResponse(
                new OrderResource($order),
                'Order created successfully',
                201
            );
        } catch (Exception $e) {
            return $this->errorResponse('Failed to create order', ['error' => $e->getMessage()], 400);
        }
    }

    public function update(Request $request, $id)
    {
        try {
            $order = $this->orderService->updateOrder($id, $request->all());
            if (!$order) {
                return $this->errorResponse('Order not found', [], 404);
            }
            return $this->successResponse(
                new OrderResource($order),
                'Order updated successfully'
            );
        } catch (Exception $e) {
            return $this->errorResponse('Failed to update order', ['error' => $e->getMessage()], 400);
        }
    }

    public function destroy($id)
    {
        try {
            $order = $this->orderService->getOrder($id);
            if (!$order) {
                return $this->errorResponse('Order not found', [], 404);
            }
            $this->orderService->deleteOrder($id);
            return $this->successResponse(null, 'Order deleted successfully');
        } catch (Exception $e) {
            return $this->errorResponse('Failed to delete order', ['error' => $e->getMessage()], 400);
        }
    }
}
