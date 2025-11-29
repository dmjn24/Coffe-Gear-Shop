<?php

namespace App\Http\Controllers\Api;

use App\Models\Order;
use App\Models\OrderItem;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use App\Http\Controllers\Controller;

class OrderController extends Controller
{
    public function store(Request $request)
    {
        $validated = $request->validate([
            'customer.firstName' => 'required|string|max:255',
            'customer.lastName' => 'required|string|max:255',
            'customer.email' => 'required|email',
            'customer.phone' => 'nullable|string|max:50',
            'customer.address' => 'required|string|max:255',
            'customer.city' => 'required|string|max:255',
            'customer.country' => 'required|string|max:255',

            'cart' => 'required|array|min:1',
            'cart.*.id' => 'required|integer',
            'cart.*.title' => 'required|string',
            'cart.*.price' => 'required|numeric',
            'cart.*.quantity' => 'required|integer|min:1',
        ]);

        try {
            $order = Order::create([
                'customer_first_name' => $validated['customer']['firstName'],
                'customer_last_name' => $validated['customer']['lastName'],
                'customer_email' => $validated['customer']['email'],
                'customer_phone' => $validated['customer']['phone'] ?? null,
                'address' => $validated['customer']['address'],
                'city' => $validated['customer']['city'],
                'country' => $validated['customer']['country'],
                'total_price' => collect($validated['cart'])->sum(fn($i) => $i['price'] * $i['quantity']),
                'payment_method' => 'cod',
            ]);
        } catch (\Exception $e) {
            Log::error('Order creation failed', ['error' => $e->getMessage()]);
            return response()->json(['error' => 'Order creation failed'], 500);
        }

        foreach ($validated['cart'] as $item) {
            OrderItem::create([
                'order_id' => $order->id,
                'product_id' => $item['id'],
                'title' => $item['title'],
                'price' => $item['price'],
                'quantity' => $item['quantity'],
            ]);
        }

        return response()->json([
            'message' => 'Order created successfully',
            'order_id' => $order->id
        ], 201);
    }
}
