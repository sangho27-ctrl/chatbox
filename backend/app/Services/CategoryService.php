<?php

namespace App\Services;

use App\Repositories\CategoryRepository;

class CategoryService
{
    protected CategoryRepository $categoryRepository;

    public function __construct(CategoryRepository $categoryRepository)
    {
        $this->categoryRepository = $categoryRepository;
    }

    public function getAllCategories($page = 1, $perPage = 15)
    {
        $skip = ($page - 1) * $perPage;
        $total = $this->categoryRepository->model()->count();
        $categories = $this->categoryRepository->all($skip, $perPage);

        return [
            'categories' => $categories,
            'pagination' => [
                'current_page' => $page,
                'per_page' => $perPage,
                'total' => $total,
                'last_page' => ceil($total / $perPage),
            ]
        ];
    }

    public function getCategory($id)
    {
        return $this->categoryRepository->find($id);
    }

    public function createCategory(array $data)
    {
        if (!isset($data['slug'])) {
            $data['slug'] = str()->slug($data['name']);
        }
        return $this->categoryRepository->create($data);
    }

    public function updateCategory($id, array $data)
    {
        if (isset($data['name']) && !isset($data['slug'])) {
            $data['slug'] = str()->slug($data['name']);
        }
        return $this->categoryRepository->update($id, $data);
    }

    public function deleteCategory($id)
    {
        return $this->categoryRepository->delete($id);
    }
}
