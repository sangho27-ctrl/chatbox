<?php

namespace App\Http\Requests\Chat;

use Illuminate\Foundation\Http\FormRequest;

class SendMessageRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'message' => 'required|string|max:2000',
        ];
    }

    public function messages(): array
    {
        return [
            'message.required' => 'Message is required',
            'message.max' => 'Message must not exceed 2000 characters',
        ];
    }
}
