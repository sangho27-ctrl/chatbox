<?php

namespace App\Http\Requests\Categories;

use Illuminate\Foundation\Http\FormRequest;

class UpdateCategoryRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'name' => 'sometimes|string|max:255|unique:categories,name,' . $this->route('category'),
            'description' => 'nullable|string',
            'slug' => 'nullable|string|unique:categories,slug,' . $this->route('category'),
        ];
    }
}
