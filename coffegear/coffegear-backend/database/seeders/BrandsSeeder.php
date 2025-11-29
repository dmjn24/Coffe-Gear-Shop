<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class BrandsSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $brands = [
            ['name' => 'Synesso', 'slug' => 'synesso', 'image' => 'https://procoffeegear.com/cdn/shop/files/8_170x.svg?v=1738331102'],
            ['name' => 'Astoria', 'slug' => 'astoria', 'image' => 'https://procoffeegear.com/cdn/shop/files/15_170x.svg?v=1738331869'],
            ['name' => 'Puq', 'slug' => 'puq', 'image' => 'https://procoffeegear.com/cdn/shop/files/13_170x.svg?v=1738331591'],
            ['name' => 'LaCimbali', 'slug' => 'lacimbali', 'image' => 'https://procoffeegear.com/cdn/shop/files/6_170x.svg?v=1738330940'],
            ['name' => 'Faema', 'slug' => 'faema', 'image' => 'https://procoffeegear.com/cdn/shop/files/3_170x.svg?v=1738330559'],
            ['name' => 'Slayer', 'slug' => 'slayer', 'image' => 'https://procoffeegear.com/cdn/shop/files/2_170x.svg?v=1738330455'],
        ];

        DB::table('brands')->insert($brands);
    }
}
