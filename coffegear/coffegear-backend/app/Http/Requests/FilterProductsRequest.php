<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class FilterProductsRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'brand' => 'sometimes|nullable|string',
            'min_price' => 'sometimes|nullable|numeric',
            'max_price' => 'sometimes|nullable|numeric',
            'in_stock' => 'sometimes|nullable',
            'discount' => 'sometimes|nullable',
            'sort' => 'sometimes|nullable|in:price_low_high,price_high_low,newest',
        ];
    }
}
