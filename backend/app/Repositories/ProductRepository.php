<?php

namespace App\Repositories;

use App\Models\Product;

class ProductRepository extends BaseRepository
{
    public function model()
    {
        return new Product();
    }

    public function getAllWithCategory($skip = 0, $take = 15, $filters = [])
    {
        $query = Product::with('category');

        if (isset($filters['category_id'])) {
            $query = $query->where('category_id', $filters['category_id']);
        }

        if (isset($filters['search'])) {
            $query = $query->where('name', 'LIKE', '%' . $filters['search'] . '%');
        }

        if (isset($filters['sort'])) {
            $query = $query->orderBy($filters['sort'], $filters['direction'] ?? 'asc');
        }

        return $query->skip($skip)->take($take)->get();
    }

    public function countWithFilters($filters = [])
    {
        $query = Product::query();

        if (isset($filters['category_id'])) {
            $query = $query->where('category_id', $filters['category_id']);
        }

        if (isset($filters['search'])) {
            $query = $query->where('name', 'LIKE', '%' . $filters['search'] . '%');
        }

        return $query->count();
    }

    public function findWithCategory($id)
    {
        return Product::with('category')->find($id);
    }
}
