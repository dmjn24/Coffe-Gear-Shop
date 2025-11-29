<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class OrderItem extends Model
{
    protected $fillable = [
        'order_id',
        'product_id',
        'title',
        'price',
        'quantity',
    ];

    // 🔹 OrderItem belongs to an Order
    public function order()
    {
        return $this->belongsTo(Order::class);
    }

    // 🔹 OrderItem belongs to a Product (optional FK)
    public function product()
    {
        return $this->belongsTo(Product::class, 'product_id');
    }
}
