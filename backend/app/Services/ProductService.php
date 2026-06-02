<?php

namespace App\Services;

use App\Repositories\ProductRepository;

class ProductService
{
    protected ProductRepository $productRepository;

    public function __construct(ProductRepository $productRepository)
    {
        $this->productRepository = $productRepository;
    }

    public function getAllProducts($page = 1, $perPage = 15, $filters = [])
    {
        $skip = ($page - 1) * $perPage;
        $products = $this->productRepository->getAllWithCategory($skip, $perPage, $filters);
        $total = $this->productRepository->countWithFilters($filters);

        return [
            'products' => $products,
            'pagination' => [
                'current_page' => $page,
                'per_page' => $perPage,
                'total' => $total,
                'last_page' => ceil($total / $perPage),
            ]
        ];
    }

    public function getProduct($id)
    {
        return $this->productRepository->findWithCategory($id);
    }

    public function createProduct(array $data)
    {
        if (!isset($data['slug'])) {
            $data['slug'] = str()->slug($data['name']);
        }
        return $this->productRepository->create($data);
    }

    public function updateProduct($id, array $data)
    {
        if (isset($data['name']) && !isset($data['slug'])) {
            $data['slug'] = str()->slug($data['name']);
        }
        return $this->productRepository->update($id, $data);
    }

    public function deleteProduct($id)
    {
        return $this->productRepository->delete($id);
    }
}
