<?php

namespace Database\Seeders;

use App\Models\Category;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class CategorySeeder extends Seeder
{
    public function run(): void
    {
        $categories = [
            [
                'name' => 'Electronics',
                'description' => 'Electronic devices and gadgets',
                'slug' => 'electronics',
            ],
            [
                'name' => 'Clothing',
                'description' => 'Apparel and fashion items',
                'slug' => 'clothing',
            ],
            [
                'name' => 'Books',
                'description' => 'Books and literature',
                'slug' => 'books',
            ],
            [
                'name' => 'Home & Kitchen',
                'description' => 'Home and kitchen products',
                'slug' => 'home-kitchen',
            ],
            [
                'name' => 'Sports',
                'description' => 'Sports and outdoor equipment',
                'slug' => 'sports',
            ],
        ];

        foreach ($categories as $category) {
            Category::create($category);
        }
    }
}
