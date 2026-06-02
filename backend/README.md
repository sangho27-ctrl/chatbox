# Laravel REST API Backend

Complete RESTful API backend built with Laravel 11, following clean architecture principles with Repository Pattern, Service Layer, and standardized API responses.

## 📋 Table of Contents

- [Installation](#installation)
- [Configuration](#configuration)
- [Running the Application](#running-the-application)
- [API Endpoints](#api-endpoints)
- [Authentication](#authentication)
- [Response Format](#response-format)
- [Pagination](#pagination)
- [Error Handling](#error-handling)
- [Database Schema](#database-schema)

---

## 🚀 Installation

### Requirements

- PHP 8.3 or higher
- Composer
- MySQL 8.0 or higher
- Laravel 11

### Steps

1. **Install dependencies**
   ```bash
   composer install
   ```

2. **Generate application key**
   ```bash
   php artisan key:generate
   ```

3. **Copy .env file and configure database**
   ```bash
   cp .env.example .env
   ```

---

## ⚙️ Configuration

### Database Setup

Update `.env` file with your database credentials:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=your_database_name
DB_USERNAME=root
DB_PASSWORD=your_password
```

### Sanctum Configuration

Sanctum is pre-configured for API token authentication.

---

## ▶️ Running the Application

### Run Migrations

```bash
php artisan migrate
```

### Seed Database (Optional)

```bash
php artisan db:seed
```

This will create:
- 5 sample categories
- 8 sample products
- 1 test user (email: test@example.com)

### Start Development Server

```bash
php artisan serve
```

Server runs at: `http://localhost:8000`

---

## 📡 API Endpoints

### Authentication

#### Register
`POST /api/register`
- Request: `{ "name", "email", "password", "password_confirmation" }`
- Response: `201` - User created

#### Login
`POST /api/login`
- Request: `{ "email", "password" }`
- Response: `200` - Returns user & token

#### Get Me
`GET /api/me` (Protected)
- Response: `200` - Current user data

#### Logout
`POST /api/logout` (Protected)
- Response: `200` - Logged out

### Products

- `GET /api/products` (Protected) - List with pagination & filters
- `GET /api/products/{id}` (Protected) - Get single product
- `POST /api/products` (Protected) - Create product
- `PUT /api/products/{id}` (Protected) - Update product
- `DELETE /api/products/{id}` (Protected) - Delete product

### Categories

- `GET /api/categories` (Protected)
- `GET /api/categories/{id}` (Protected)
- `POST /api/categories` (Protected)
- `PUT /api/categories/{id}` (Protected)
- `DELETE /api/categories/{id}` (Protected)

### Orders

- `GET /api/orders` (Protected)
- `GET /api/orders/{id}` (Protected)
- `POST /api/orders` (Protected)
- `PUT /api/orders/{id}` (Protected)
- `DELETE /api/orders/{id}` (Protected)

---

## 🔐 Authentication

Add Bearer token to request headers:

```
Authorization: Bearer your_sanctum_token_here
```

---

## 📦 Response Format

### Success Response
```json
{
  "success": true,
  "message": "Operation successful",
  "data": {}
}
```

### Paginated Response
```json
{
  "success": true,
  "message": "Data retrieved",
  "data": [],
  "meta": {
    "current_page": 1,
    "per_page": 15,
    "total": 100,
    "last_page": 7
  }
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error message",
  "errors": {}
}
```

---

## 📄 Pagination

All list endpoints support pagination:

```
GET /api/products?page=2&per_page=20
```

---

## ⚠️ Error Handling

- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `404` - Not Found
- `500` - Server Error

---

## 🗄️ Database Schema

### Users, Categories, Products, Orders, Order Items

See database migrations in `database/migrations/`

---

## 📁 Project Structure

```
app/
├── Http/
│   ├── Controllers/Api/
│   ├── Requests/
│   └── Resources/
├── Services/
├── Repositories/
├── Models/
└── Traits/

database/
├── migrations/
└── seeders/

routes/
└── api.php
```

---

## 🛠️ Architecture

- **Controllers** - HTTP request handling
- **Services** - Business logic
- **Repositories** - Data access layer
- **Models** - Database entities
- **Requests** - Input validation
- **Resources** - Response formatting
- **Traits** - Reusable functionality

---

## ✨ Features

✅ RESTful API with clean architecture
✅ Sanctum authentication
✅ Repository Pattern
✅ Service Layer
✅ Form validation
✅ Standardized responses
✅ Pagination with filters
✅ Comprehensive error handling
✅ Database migrations & seeders
✅ CORS enabled

---

## 📝 License

Open source project.


## Security Vulnerabilities

If you discover a security vulnerability within Laravel, please send an e-mail to Taylor Otwell via [taylor@laravel.com](mailto:taylor@laravel.com). All security vulnerabilities will be promptly addressed.

## License

The Laravel framework is open-sourced software licensed under the [MIT license](https://opensource.org/licenses/MIT).
