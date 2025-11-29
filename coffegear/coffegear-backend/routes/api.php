<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\BrandController;
use App\Http\Controllers\Api\OrderController;
use App\Http\Controllers\Api\ProductController;
use App\Http\Controllers\Api\CategoryController;

Route::get('/categories/main', [CategoryController::class, 'mainCategories']);
Route::get('/categories/{slug}/subcategories', [CategoryController::class, 'subcategoriesByParentSlug']);
Route::get('/categories/{slug}/products', [CategoryController::class, 'productsByCategorySlug']);
Route::get('/categories/{slug}/brands', [CategoryController::class, 'brandsByCategorySlug']);
Route::get('/categories/slug/{slug}', [CategoryController::class, 'showBySlug']);
Route::get('/categories/{slug}/products/filter', [CategoryController::class, 'filterProducts']);

Route::get('/products/slug/{slug}', [ProductController::class, 'showBySlug']);
Route::get('/products/featured/{slug}', [ProductController::class, 'featuredByCategory']);

Route::get('/brands', [BrandController::class, 'index']);

Route::post('/orders', [OrderController::class, 'store']);
