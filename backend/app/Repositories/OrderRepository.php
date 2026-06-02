<?php

namespace App\Repositories;

use App\Models\Order;

class OrderRepository extends BaseRepository
{
    public function model()
    {
        return new Order();
    }

    public function getAllWithItems($userId = null, $skip = 0, $take = 15)
    {
        $query = Order::with('orderItems.product', 'user');

        if ($userId) {
            $query = $query->where('user_id', $userId);
        }

        return $query->skip($skip)->take($take)->get();
    }

    public function findWithItems($id)
    {
        return Order::with('orderItems.product', 'user')->find($id);
    }

    public function countByUserId($userId)
    {
        return Order::where('user_id', $userId)->count();
    }
}
