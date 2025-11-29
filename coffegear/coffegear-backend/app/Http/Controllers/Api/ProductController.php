<?php

namespace App\Http\Controllers\Api;

use App\Models\Brand;
use App\Models\Product;
use App\Models\Category;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;

class ProductController extends Controller
{
    public function index()
    {
        $products = Product::with(['brand', 'category', 'images'])
            ->orderBy('created_at', 'desc')
            ->paginate(9);

        return response()->json($products);
    }

    public function showBySlug($slug)
    {
        $product = Product::with(['brand', 'category', 'images'])
            ->where('slug', $slug)
            ->firstOrFail();

        return response()->json($product);
    }

    public function featuredByCategory($slug)
    {
        $category = Category::where('slug', $slug)->firstOrFail();

        $subcategoryIds = $category->children()->pluck('id');

        $product = Product::with('images')
            ->whereIn('category_id', $subcategoryIds->isNotEmpty() ? $subcategoryIds : [$category->id])
            ->orderBy('price', 'desc')
            ->first();

        if (!$product) {
            return response()->json(['message' => 'No product found'], 404);
        }

        return response()->json($product);
    }
}
