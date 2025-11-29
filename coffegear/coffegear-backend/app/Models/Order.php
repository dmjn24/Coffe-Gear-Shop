<?php

namespace App\Models;

use App\Models\OrderItem;
use Illuminate\Database\Eloquent\Model;

class Order extends Model
{
    protected $fillable = [
        'customer_first_name',
        'customer_last_name',
        'customer_email',
        'customer_phone',
        'address',
        'city',
        'country',
        'total_price',
        'payment_method',
    ];

    public function items()
    {
        return $this->hasMany(OrderItem::class);
    }
}
