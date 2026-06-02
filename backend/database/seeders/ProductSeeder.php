<?php

namespace Database\Seeders;

use App\Models\Product;
use Illuminate\Database\Seeder;

class ProductSeeder extends Seeder
{
    public function run(): void
    {
        $products = [
            [
                'name' => 'iPhone 15',
                'description' => 'Latest Apple iPhone with advanced features',
                'price' => 999.99,
                'stock' => 50,
                'category_id' => 1,
                'thumbnail' => 'https://via.placeholder.com/300?text=iPhone+15',
                'slug' => 'iphone-15',
            ],
            [
                'name' => 'Samsung Galaxy S24',
                'description' => 'High-end Android smartphone',
                'price' => 899.99,
                'stock' => 40,
                'category_id' => 1,
                'thumbnail' => 'https://via.placeholder.com/300?text=Galaxy+S24',
                'slug' => 'samsung-galaxy-s24',
            ],
            [
                'name' => 'MacBook Pro',
                'description' => 'Professional laptop for creators',
                'price' => 1999.99,
                'stock' => 25,
                'category_id' => 1,
                'thumbnail' => 'https://via.placeholder.com/300?text=MacBook+Pro',
                'slug' => 'macbook-pro',
            ],
            [
                'name' => 'T-Shirt',
                'description' => 'Comfortable cotton t-shirt',
                'price' => 29.99,
                'stock' => 100,
                'category_id' => 2,
                'thumbnail' => 'https://via.placeholder.com/300?text=T-Shirt',
                'slug' => 't-shirt',
            ],
            [
                'name' => 'Jeans',
                'description' => 'Classic blue jeans',
                'price' => 79.99,
                'stock' => 75,
                'category_id' => 2,
                'thumbnail' => 'https://via.placeholder.com/300?text=Jeans',
                'slug' => 'jeans',
            ],
            [
                'name' => 'The Great Gatsby',
                'description' => 'Classic novel by F. Scott Fitzgerald',
                'price' => 14.99,
                'stock' => 200,
                'category_id' => 3,
                'thumbnail' => 'https://via.placeholder.com/300?text=Great+Gatsby',
                'slug' => 'the-great-gatsby',
            ],
            [
                'name' => 'Coffee Maker',
                'description' => 'Automatic drip coffee maker',
                'price' => 39.99,
                'stock' => 80,
                'category_id' => 4,
                'thumbnail' => 'https://via.placeholder.com/300?text=Coffee+Maker',
                'slug' => 'coffee-maker',
            ],
            [
                'name' => 'Yoga Mat',
                'description' => 'Non-slip yoga mat',
                'price' => 24.99,
                'stock' => 120,
                'category_id' => 5,
                'thumbnail' => 'https://via.placeholder.com/300?text=Yoga+Mat',
                'slug' => 'yoga-mat',
            ],
        ];

        foreach ($products as $product) {
            Product::create($product);
        }
    }
}
