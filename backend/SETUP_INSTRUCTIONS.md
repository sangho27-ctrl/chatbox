# Laravel Backend Setup Instructions

## Quick Start

### 1. Environment Setup

```bash
# Navigate to backend directory
cd backend

# Copy environment file
cp .env.example .env

# Update .env with your database credentials
```

### 2. Install Dependencies

```bash
composer install
```

### 3. Generate Application Key

```bash
php artisan key:generate
```

### 4. Install Sanctum (API Authentication)

```bash
composer require laravel/sanctum
php artisan vendor:publish --provider="Laravel\Sanctum\SanctumServiceProvider"
```

### 5. Run Migrations

```bash
php artisan migrate
```

### 6. Seed Database (Optional)

```bash
php artisan db:seed
```

This creates:
- **5 Categories**: Electronics, Clothing, Books, Home & Kitchen, Sports
- **8 Products**: With sample data
- **1 Test User**: 
  - Email: `test@example.com`
  - Password: `password`

### 7. Start Development Server

```bash
php artisan serve
```

Server runs at: `http://localhost:8000`

---

## 📌 Testing the API

### 1. Register a New User

```bash
curl -X POST http://localhost:8000/api/register \
  -H "Content-Type: application/json" \
  -H "Accept: application/json" \
  -d '{
    "name": "Your Name",
    "email": "your@email.com",
    "password": "password123",
    "password_confirmation": "password123"
  }'
```

### 2. Login

```bash
curl -X POST http://localhost:8000/api/login \
  -H "Content-Type: application/json" \
  -H "Accept: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password"
  }'
```

Copy the `token` from response.

### 3. Get Current User

```bash
curl -X GET http://localhost:8000/api/me \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Accept: application/json"
```

### 4. List Products

```bash
curl -X GET "http://localhost:8000/api/products?page=1&per_page=15" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Accept: application/json"
```

---

## 🗂️ Project Structure

```
backend/
├── app/
│   ├── Http/
│   │   ├── Controllers/Api/
│   │   │   ├── AuthController.php
│   │   │   ├── ProductController.php
│   │   │   ├── CategoryController.php
│   │   │   ├── OrderController.php
│   │   │   └── BaseController.php
│   │   ├── Requests/
│   │   │   ├── Auth/
│   │   │   ├── Products/
│   │   │   ├── Categories/
│   │   │   └── Orders/
│   │   ├── Resources/
│   │   │   ├── UserResource.php
│   │   │   ├── ProductResource.php
│   │   │   ├── CategoryResource.php
│   │   │   ├── OrderResource.php
│   │   │   └── OrderItemResource.php
│   │   └── Middleware/
│   ├── Services/
│   │   ├── AuthService.php
│   │   ├── ProductService.php
│   │   ├── CategoryService.php
│   │   └── OrderService.php
│   ├── Repositories/
│   │   ├── Contracts/RepositoryInterface.php
│   │   ├── BaseRepository.php
│   │   ├── UserRepository.php
│   │   ├── ProductRepository.php
│   │   ├── CategoryRepository.php
│   │   └── OrderRepository.php
│   ├── Models/
│   │   ├── User.php
│   │   ├── Product.php
│   │   ├── Category.php
│   │   ├── Order.php
│   │   └── OrderItem.php
│   ├── Exceptions/
│   │   └── ApiException.php
│   └── Traits/
│       └── ApiResponse.php
├── database/
│   ├── migrations/
│   │   ├── create_categories_table.php
│   │   ├── create_products_table.php
│   │   ├── create_orders_table.php
│   │   └── create_order_items_table.php
│   └── seeders/
│       ├── CategorySeeder.php
│       ├── ProductSeeder.php
│       └── DatabaseSeeder.php
├── routes/
│   └── api.php
├── config/
│   └── sanctum.php
├── .env
├── .env.example
├── composer.json
├── README.md
├── SETUP_INSTRUCTIONS.md
└── POSTMAN_COLLECTION.json
```

---

## 🔒 Authentication Flow

### 1. Register
`POST /api/register` → Create new user account

### 2. Login
`POST /api/login` → Get authentication token

### 3. Use Token
Add header to all protected requests:
```
Authorization: Bearer token_here
```

### 4. Logout
`POST /api/logout` → Invalidate token

---

## 📊 Database Tables

### users
```
id | name | email | password | created_at | updated_at
```

### categories
```
id | name | description | slug | created_at | updated_at
```

### products
```
id | name | description | price | stock | category_id | thumbnail | slug | created_at | updated_at
```

### orders
```
id | user_id | status | total_price | notes | created_at | updated_at
```

### order_items
```
id | order_id | product_id | quantity | price | created_at | updated_at
```

### personal_access_tokens (Sanctum)
```
id | tokenable_id | tokenable_type | name | token | abilities | created_at | updated_at
```

---

## 🛠️ Development Tips

### Create New Endpoint

1. **Create Migration** (if needed)
   ```bash
   php artisan make:migration create_table_name
   ```

2. **Create Model**
   ```bash
   php artisan make:model ModelName -m
   ```

3. **Create Repository**
   - Extend `BaseRepository`
   - Implement repository methods

4. **Create Service**
   - Inject repository
   - Add business logic

5. **Create Controller**
   - Extend `BaseController`
   - Use service for logic

6. **Create Request Validation**
   ```bash
   php artisan make:request NameRequest
   ```

7. **Create Resource**
   ```bash
   php artisan make:resource NameResource
   ```

8. **Add Routes** in `routes/api.php`

---

## 🧪 Testing with Postman

1. Import `POSTMAN_COLLECTION.json` into Postman
2. Replace `{token}` with actual token from login response
3. Test each endpoint

Or use the [Online Collection](./POSTMAN_COLLECTION.json)

---

## ⚙️ Configuration

### CORS Settings

Update `.env` if needed for CORS:
```env
SANCTUM_STATEFUL_DOMAINS=localhost:3000,127.0.0.1:3000
```

### Pagination

Default pagination: **15 items per page**

Change with query parameter:
```
?per_page=50
```

### Response Format

All responses follow standardized format:

```json
{
  "success": true/false,
  "message": "Response message",
  "data": {},
  "meta": {}
}
```

---

## 🐛 Troubleshooting

### Database Connection Error
- Verify database exists
- Check `.env` credentials
- Run `php artisan migrate`

### Token Invalid Error
- Ensure token is valid and not expired
- Check Authorization header format
- Re-login if needed

### Port Already in Use
```bash
php artisan serve --port=8001
```

### Clear Cache
```bash
php artisan cache:clear
php artisan config:cache
```

---

## 📝 API Documentation

Full API documentation is in `README.md`

---

## ✅ Checklist

- [ ] Clone backend directory
- [ ] Run `composer install`
- [ ] Copy `.env.example` to `.env`
- [ ] Update database credentials in `.env`
- [ ] Run `php artisan key:generate`
- [ ] Run `php artisan migrate`
- [ ] Run `php artisan db:seed`
- [ ] Start server with `php artisan serve`
- [ ] Test with Postman or cURL
- [ ] Check API responses match frontend expectations

---

## 📚 Resources

- [Laravel Documentation](https://laravel.com/docs)
- [Sanctum Documentation](https://laravel.com/docs/sanctum)
- [Eloquent ORM](https://laravel.com/docs/eloquent)
- [API Resources](https://laravel.com/docs/eloquent-resources)

---

## 🤝 Support

For issues or questions, refer to the main README.md or Laravel documentation.
