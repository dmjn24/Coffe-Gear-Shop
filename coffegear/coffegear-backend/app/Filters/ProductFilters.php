<?php

namespace App\Filters;

use App\Models\Brand;
use Illuminate\Support\Str;

class ProductFilters extends QueryFilter
{
    protected function filterBrand($slug)
    {
        $brand = Brand::where('slug', $slug)->first();
        if ($brand) {
            $this->query->where('brand_id', $brand->id);
        }
    }

    protected function filterMinPrice($value)
    {
        $this->query->where('price', '>=', (float) $value);
    }

    protected function filterMaxPrice($value)
    {
        $this->query->where('price', '<=', (float) $value);
    }

    protected function filterInStock($value)
    {
        // Accept true/1 or "true" depending on request
        if (filter_var($value, FILTER_VALIDATE_BOOLEAN)) {
            $this->query->where('stock', '>', 0);
        }
    }

    protected function filterDiscount($value)
    {
        if (filter_var($value, FILTER_VALIDATE_BOOLEAN)) {
            $this->query->whereNotNull('discount')->where('discount', '>', 0);
        }
    }

    protected function filterSort($value)
    {
        switch ($value) {
            case 'price_low_high':
                $this->query->orderBy('price', 'asc');
                break;
            case 'price_high_low':
                $this->query->orderBy('price', 'desc');
                break;
            case 'newest':
                $this->query->orderBy('created_at', 'desc');
                break;
        }
    }
}
