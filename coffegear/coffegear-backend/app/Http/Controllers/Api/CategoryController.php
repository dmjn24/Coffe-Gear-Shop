<?php

namespace App\Http\Controllers\Api;

use App\Models\Brand;
use App\Models\Product;
use App\Models\Category;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use App\Http\Requests\FilterProductsRequest;

class CategoryController extends Controller
{
    public function mainCategories()
    {
        $categories = Category::with('children')
            ->whereNull('parent_id')
            ->get();

        return response()->json($categories);
    }

    public function subcategoriesByParentSlug($slug)
    {
        $parent = Category::where('slug', $slug)->firstOrFail();

        $subcategories = Category::where('parent_id', $parent->id)
            ->with('children')
            ->get();

        return response()->json([
            'parent' => $parent->name,
            'subcategories' => $subcategories
        ]);
    }

    public function productsByCategorySlug($slug)
    {
        $category = Category::where('slug', $slug)->firstOrFail();

        $categoryIds = Category::where('parent_id', $category->id)
            ->orWhere('id', $category->id)
            ->pluck('id');

        $products = Product::whereIn('category_id', $categoryIds)
            ->with('images')
            ->get();

        return response()->json(['products' => $products]);
    }

    public function showBySlug($slug)
    {
        $category = Category::with(['children.products', 'products'])
            ->where('slug', $slug)
            ->firstOrFail();

        return response()->json($category);
    }

    public function brandsByCategorySlug($slug)
    {
        $category = Category::with('children')->where('slug', $slug)->firstOrFail();

        $categoryIds = array_merge([$category->id], $category->allChildrenIds());

        $brands = Brand::whereHas('products', function ($q) use ($categoryIds) {
            $q->whereIn('category_id', $categoryIds);
        })->get();

        return response()->json([
            'category' => $category->name,
            'brands' => $brands
        ]);
    }

    public function filterProducts(FilterProductsRequest $request, $slug)
    {
        $category = Category::where('slug', $slug)->firstOrFail();

        $categoryIds = Category::where('id', $category->id)
            ->orWhere('parent_id', $category->id)
            ->pluck('id')
            ->toArray();

        $filters = $request->validated();

        $products = Product::with(['brand', 'category', 'images'])
            ->whereIn('category_id', $categoryIds)
            ->filter($filters)
            ->paginate(12);

        return response()->json($products);
    }
}
