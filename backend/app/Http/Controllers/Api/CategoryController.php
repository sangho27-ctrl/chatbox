<?php

namespace App\Http\Controllers\Api;

use App\Http\Requests\Categories\StoreCategoryRequest;
use App\Http\Requests\Categories\UpdateCategoryRequest;
use App\Http\Resources\CategoryResource;
use App\Services\CategoryService;
use Exception;
use Illuminate\Http\Request;

class CategoryController extends BaseController
{
    protected CategoryService $categoryService;

    public function __construct(CategoryService $categoryService)
    {
        $this->categoryService = $categoryService;
    }

    public function index(Request $request)
    {
        try {
            $page = $request->get('page', 1);
            $perPage = $request->get('per_page', 15);

            $data = $this->categoryService->getAllCategories($page, $perPage);
            return $this->paginatedResponse(
                CategoryResource::collection($data['categories']),
                $data['pagination'],
                'Categories retrieved successfully'
            );
        } catch (Exception $e) {
            return $this->errorResponse('Failed to retrieve categories', ['error' => $e->getMessage()], 400);
        }
    }

    public function show($id)
    {
        try {
            $category = $this->categoryService->getCategory($id);
            if (!$category) {
                return $this->errorResponse('Category not found', [], 404);
            }
            return $this->successResponse(
                new CategoryResource($category),
                'Category retrieved successfully'
            );
        } catch (Exception $e) {
            return $this->errorResponse('Failed to retrieve category', ['error' => $e->getMessage()], 400);
        }
    }

    public function store(StoreCategoryRequest $request)
    {
        try {
            $category = $this->categoryService->createCategory($request->validated());
            return $this->successResponse(
                new CategoryResource($category),
                'Category created successfully',
                201
            );
        } catch (Exception $e) {
            return $this->errorResponse('Failed to create category', ['error' => $e->getMessage()], 400);
        }
    }

    public function update(UpdateCategoryRequest $request, $id)
    {
        try {
            $category = $this->categoryService->updateCategory($id, $request->validated());
            if (!$category) {
                return $this->errorResponse('Category not found', [], 404);
            }
            return $this->successResponse(
                new CategoryResource($category),
                'Category updated successfully'
            );
        } catch (Exception $e) {
            return $this->errorResponse('Failed to update category', ['error' => $e->getMessage()], 400);
        }
    }

    public function destroy($id)
    {
        try {
            $category = $this->categoryService->getCategory($id);
            if (!$category) {
                return $this->errorResponse('Category not found', [], 404);
            }
            $this->categoryService->deleteCategory($id);
            return $this->successResponse(null, 'Category deleted successfully');
        } catch (Exception $e) {
            return $this->errorResponse('Failed to delete category', ['error' => $e->getMessage()], 400);
        }
    }
}
