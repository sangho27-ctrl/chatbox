<?php

namespace App\Http\Requests\Products;

use Illuminate\Foundation\Http\FormRequest;

class UpdateProductRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'name' => 'sometimes|string|max:255',
            'description' => 'nullable|string',
            'price' => 'sometimes|numeric|min:0',
            'stock' => 'sometimes|integer|min:0',
            'category_id' => 'sometimes|integer|exists:categories,id',
            'thumbnail' => 'nullable|string|url',
            'slug' => 'nullable|string|unique:products,slug,' . $this->route('product'),
        ];
    }

    public function messages(): array
    {
        return [
            'price.numeric' => 'Price must be a number',
            'category_id.exists' => 'Selected category does not exist',
        ];
    }
}
