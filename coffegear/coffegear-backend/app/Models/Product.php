<?php

namespace App\Models;

use App\Models\Brand;
use App\Models\Category;
use App\Models\ProductImage;
use App\Filters\ProductFilters;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Product extends Model
{
    protected $fillable = [
        'name',
        'slug',
        'description',
        'price',
        'stock',
        'discount',
        'category_id',
        'brand_id',
    ];

    public function scopeFilter($query, array $filters)
    {
        return (new ProductFilters($query))->apply($filters);
    }

    public function category()
    {
        $this->belongsTo(Category::class);
    }

    public function brand()
    {
        $this->belongsTo(Brand::class);
    }

    public function images()
    {
        $this->hasMany(ProductImage::class);
    }
}
