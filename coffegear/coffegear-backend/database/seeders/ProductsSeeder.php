<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;

class ProductsSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $products = [
            [
                'name' => 'Faema V60',
                'slug' => 'faema-v60',
                'description' => 'Classic pour-over coffee brewer.',
                'price' => 25.00,
                'stock' => 50,
                'discount' => 10,
                'category_id' => DB::table('categories')->where('slug', 'brewers')->value('id'),
                'brand_id' => DB::table('brands')->where('slug', 'faema')->value('id'),
            ],
            [
                'name' => 'Synesso Espresso Machine',
                'slug' => 'synesso-espresso-machine',
                'description' => 'Compact espresso machine for home use.',
                'price' => 350.00,
                'stock' => 15,
                'discount' => 5,
                'category_id' => DB::table('categories')->where('slug', 'espresso-machines')->value('id'),
                'brand_id' => DB::table('brands')->where('slug', 'synesso')->value('id'),
            ],
            [
                'name' => 'Astoria Cold Brew',
                'slug' => 'astoria-cold-brew',
                'description' => 'Compact espresso machine for home use.',
                'price' => 290.00,
                'stock' => 11,
                'discount' => 15,
                'category_id' => DB::table('categories')->where('slug', 'cold-brew')->value('id'),
                'brand_id' => DB::table('brands')->where('slug', 'astoria')->value('id'),
            ],
            [
                'name' => 'Puq Cold Brew',
                'slug' => 'puq-french-press',
                'description' => 'Compact espresso machine for home use.',
                'price' => 420.00,
                'stock' => 11,
                'discount' => 15,
                'category_id' => DB::table('categories')->where('slug', 'french-press')->value('id'),
                'brand_id' => DB::table('brands')->where('slug', 'puq')->value('id'),
            ],
            [
                'name' => 'LaCimbali Stagg Grinder',
                'slug' => 'lacimbali-stagg-grinder',
                'description' => 'Premium burr grinder with precision.',
                'price' => 200.00,
                'stock' => 20,
                'discount' => null,
                'category_id' => DB::table('categories')->where('slug', 'grinders')->value('id'),
                'brand_id' => DB::table('brands')->where('slug', 'lacimbali')->value('id'),
            ],
            [
                'name' => 'LaCimbali Stagg Burr Grinder',
                'slug' => 'lacimbali-stagg-burr-grinder',
                'description' => 'Premium burr grinder with precision.',
                'price' => 220.00,
                'stock' => 15,
                'discount' => 10,
                'category_id' => DB::table('categories')->where('slug', 'burr-grinders')->value('id'),
                'brand_id' => DB::table('brands')->where('slug', 'lacimbali')->value('id'),
            ],
            [
                'name' => 'PuQ Pro Burr Grinder',
                'slug' => 'puq-pro-burr-grinder',
                'description' => 'High-end burr grinder for home and commercial use.',
                'price' => 250.00,
                'stock' => 10,
                'discount' => 15,
                'category_id' => DB::table('categories')->where('slug', 'burr-grinders')->value('id'),
                'brand_id' => DB::table('brands')->where('slug', 'puq')->value('id'),
            ],
            [
                'name' => 'Astoria Mini Slim Plus',
                'slug' => 'astoria-mini-slim-manual-grinder',
                'description' => 'Compact manual grinder with ceramic burrs.',
                'price' => 40.00,
                'stock' => 30,
                'discount' => null,
                'category_id' => DB::table('categories')->where('slug', 'manual-grinders')->value('id'),
                'brand_id' => DB::table('brands')->where('slug', 'astoria')->value('id'),
            ],
            [
                'name' => 'Synesso Mini Hand Grinder',
                'slug' => 'synesso-mini-hand-grinder',
                'description' => 'Durable manual grinder with stainless steel burrs.',
                'price' => 45.00,
                'stock' => 25,
                'discount' => 5,
                'category_id' => DB::table('categories')->where('slug', 'manual-grinders')->value('id'),
                'brand_id' => DB::table('brands')->where('slug', 'synesso')->value('id'),
            ],
            [
                'name' => 'Faema F203 Blade Grinder',
                'slug' => 'faema-f203-blade-grinder',
                'description' => 'Affordable electric blade grinder.',
                'price' => 30.00,
                'stock' => 40,
                'discount' => null,
                'category_id' => DB::table('categories')->where('slug', 'blade-grinders')->value('id'),
                'brand_id' => DB::table('brands')->where('slug', 'faema')->value('id'),
            ],
            [
                'name' => 'Slayer Beach Blade Grinder',
                'slug' => 'slayer-beach-blade-grinder',
                'description' => 'Compact blade grinder for daily use.',
                'price' => 25.00,
                'stock' => 35,
                'discount' => 5,
                'category_id' => DB::table('categories')->where('slug', 'blade-grinders')->value('id'),
                'brand_id' => DB::table('brands')->where('slug', 'slayer')->value('id'),
            ],
        ];

        DB::table('products')->insert($products);
    }
}
