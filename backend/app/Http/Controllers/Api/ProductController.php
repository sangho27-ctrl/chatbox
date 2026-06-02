<?php

namespace App\Http\Controllers\Api;

use App\Http\Requests\Products\StoreProductRequest;
use App\Http\Requests\Products\UpdateProductRequest;
use App\Http\Resources\ProductResource;
use App\Services\ProductService;
use Exception;
use Illuminate\Http\Request;

class ProductController extends BaseController
{
    protected ProductService $productService;

    public function __construct(ProductService $productService)
    {
        $this->productService = $productService;
    }

    public function index(Request $request)
    {
        try {
            $page = $request->get('page', 1);
            $perPage = $request->get('per_page', 15);
            $filters = [
                'search' => $request->get('search'),
                'category_id' => $request->get('category_id'),
                'sort' => $request->get('sort', 'id'),
                'direction' => $request->get('direction', 'asc'),
            ];

            $data = $this->productService->getAllProducts($page, $perPage, $filters);
            return $this->paginatedResponse(
                ProductResource::collection($data['products']),
                $data['pagination'],
                'Products retrieved successfully'
            );
        } catch (Exception $e) {
            return $this->errorResponse('Failed to retrieve products', ['error' => $e->getMessage()], 400);
        }
    }

    public function show($id)
    {
        try {
            $product = $this->productService->getProduct($id);
            if (!$product) {
                return $this->errorResponse('Product not found', [], 404);
            }
            return $this->successResponse(
                new ProductResource($product),
                'Product retrieved successfully'
            );
        } catch (Exception $e) {
            return $this->errorResponse('Failed to retrieve product', ['error' => $e->getMessage()], 400);
        }
    }

    public function store(StoreProductRequest $request)
    {
        try {
            $product = $this->productService->createProduct($request->validated());
            return $this->successResponse(
                new ProductResource($product),
                'Product created successfully',
                201
            );
        } catch (Exception $e) {
            return $this->errorResponse('Failed to create product', ['error' => $e->getMessage()], 400);
        }
    }

    public function update(UpdateProductRequest $request, $id)
    {
        try {
            $product = $this->productService->updateProduct($id, $request->validated());
            if (!$product) {
                return $this->errorResponse('Product not found', [], 404);
            }
            return $this->successResponse(
                new ProductResource($product),
                'Product updated successfully'
            );
        } catch (Exception $e) {
            return $this->errorResponse('Failed to update product', ['error' => $e->getMessage()], 400);
        }
    }

    public function destroy($id)
    {
        try {
            $product = $this->productService->getProduct($id);
            if (!$product) {
                return $this->errorResponse('Product not found', [], 404);
            }
            $this->productService->deleteProduct($id);
            return $this->successResponse(null, 'Product deleted successfully');
        } catch (Exception $e) {
            return $this->errorResponse('Failed to delete product', ['error' => $e->getMessage()], 400);
        }
    }
}
