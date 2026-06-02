<?php

namespace App\Services;

use App\Models\OrderItem;
use App\Repositories\OrderRepository;

class OrderService
{
    protected OrderRepository $orderRepository;

    public function __construct(OrderRepository $orderRepository)
    {
        $this->orderRepository = $orderRepository;
    }

    public function getAllOrders($userId = null, $page = 1, $perPage = 15)
    {
        $skip = ($page - 1) * $perPage;
        $orders = $this->orderRepository->getAllWithItems($userId, $skip, $perPage);
        $total = $userId ? $this->orderRepository->countByUserId($userId) : $this->orderRepository->model()->count();

        return [
            'orders' => $orders,
            'pagination' => [
                'current_page' => $page,
                'per_page' => $perPage,
                'total' => $total,
                'last_page' => ceil($total / $perPage),
            ]
        ];
    }

    public function getOrder($id)
    {
        return $this->orderRepository->findWithItems($id);
    }

    public function createOrder(array $data, $userId)
    {
        $order = $this->orderRepository->create([
            'user_id' => $userId,
            'status' => $data['status'],
            'total_price' => $data['total_price'],
            'notes' => $data['notes'] ?? null,
        ]);

        if (isset($data['items']) && is_array($data['items'])) {
            foreach ($data['items'] as $item) {
                OrderItem::create([
                    'order_id' => $order->id,
                    'product_id' => $item['product_id'],
                    'quantity' => $item['quantity'],
                    'price' => $item['price'],
                ]);
            }
        }

        return $this->orderRepository->findWithItems($order->id);
    }

    public function updateOrder($id, array $data)
    {
        $order = $this->orderRepository->update($id, [
            'status' => $data['status'] ?? null,
            'total_price' => $data['total_price'] ?? null,
            'notes' => $data['notes'] ?? null,
        ]);

        return $order ? $this->orderRepository->findWithItems($id) : null;
    }

    public function deleteOrder($id)
    {
        OrderItem::where('order_id', $id)->delete();
        return $this->orderRepository->delete($id);
    }
}
