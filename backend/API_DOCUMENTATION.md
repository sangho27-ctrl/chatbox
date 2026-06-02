# API Documentation

Complete REST API endpoints documentation with request/response examples.

## Base URL

```
http://localhost:8000/api
```

## Authentication

All endpoints (except register and login) require Bearer token:

```
Authorization: Bearer your_sanctum_token_here
```

---

## 🔐 Authentication Endpoints

### POST /register

Register a new user account.

**Request:**
```bash
curl -X POST http://localhost:8000/api/register \
  -H "Content-Type: application/json" \
  -H "Accept: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "password_confirmation": "password123"
  }'
```

**Response (201):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "id": 2,
    "name": "John Doe",
    "email": "john@example.com",
    "created_at": "2024-01-01T12:00:00Z",
    "updated_at": "2024-01-01T12:00:00Z"
  }
}
```

---

### POST /login

Login and receive authentication token.

**Request:**
```bash
curl -X POST http://localhost:8000/api/login \
  -H "Content-Type: application/json" \
  -H "Accept: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password"
  }'
```

**Response (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": 1,
      "name": "Test User",
      "email": "test@example.com",
      "created_at": "2024-01-01T00:00:00Z",
      "updated_at": "2024-01-01T00:00:00Z"
    },
    "token": "1|abcdef123456789xyz..."
  }
}
```

---

### GET /me

Get current authenticated user.

**Request:**
```bash
curl -X GET http://localhost:8000/api/me \
  -H "Authorization: Bearer your_token" \
  -H "Accept: application/json"
```

**Response (200):**
```json
{
  "success": true,
  "message": "User data retrieved",
  "data": {
    "id": 1,
    "name": "Test User",
    "email": "test@example.com",
    "created_at": "2024-01-01T00:00:00Z",
    "updated_at": "2024-01-01T00:00:00Z"
  }
}
```

---

### POST /logout

Logout and invalidate token.

**Request:**
```bash
curl -X POST http://localhost:8000/api/logout \
  -H "Authorization: Bearer your_token" \
  -H "Accept: application/json"
```

**Response (200):**
```json
{
  "success": true,
  "message": "Logged out successfully",
  "data": null
}
```

---

## 📦 Product Endpoints

### GET /products

List all products with pagination and filters.

**Query Parameters:**
- `page` (int, default: 1)
- `per_page` (int, default: 15)
- `search` (string, optional)
- `category_id` (int, optional)
- `sort` (string, optional: id, name, price)
- `direction` (string, optional: asc, desc)

**Request:**
```bash
curl -X GET "http://localhost:8000/api/products?page=1&per_page=10&category_id=1&sort=price&direction=asc" \
  -H "Authorization: Bearer your_token" \
  -H "Accept: application/json"
```

**Response (200):**
```json
{
  "success": true,
  "message": "Products retrieved successfully",
  "data": [
    {
      "id": 1,
      "name": "iPhone 15",
      "description": "Latest Apple iPhone with advanced features",
      "price": 999.99,
      "stock": 50,
      "thumbnail": "https://via.placeholder.com/300?text=iPhone+15",
      "slug": "iphone-15",
      "category": {
        "id": 1,
        "name": "Electronics",
        "description": "Electronic devices and gadgets",
        "slug": "electronics",
        "created_at": "2024-01-01T00:00:00Z",
        "updated_at": "2024-01-01T00:00:00Z"
      },
      "created_at": "2024-01-01T00:00:00Z",
      "updated_at": "2024-01-01T00:00:00Z"
    }
  ],
  "meta": {
    "current_page": 1,
    "per_page": 10,
    "total": 8,
    "last_page": 1
  }
}
```

---

### GET /products/{id}

Get a single product.

**Request:**
```bash
curl -X GET http://localhost:8000/api/products/1 \
  -H "Authorization: Bearer your_token" \
  -H "Accept: application/json"
```

**Response (200):**
```json
{
  "success": true,
  "message": "Product retrieved successfully",
  "data": {
    "id": 1,
    "name": "iPhone 15",
    "description": "Latest Apple iPhone with advanced features",
    "price": 999.99,
    "stock": 50,
    "thumbnail": "https://via.placeholder.com/300?text=iPhone+15",
    "slug": "iphone-15",
    "category": {
      "id": 1,
      "name": "Electronics",
      "description": "Electronic devices and gadgets",
      "slug": "electronics",
      "created_at": "2024-01-01T00:00:00Z",
      "updated_at": "2024-01-01T00:00:00Z"
    },
    "created_at": "2024-01-01T00:00:00Z",
    "updated_at": "2024-01-01T00:00:00Z"
  }
}
```

---

### POST /products

Create a new product.

**Request:**
```bash
curl -X POST http://localhost:8000/api/products \
  -H "Authorization: Bearer your_token" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json" \
  -d '{
    "name": "Samsung Galaxy S24",
    "description": "High-end Android smartphone",
    "price": 899.99,
    "stock": 40,
    "category_id": 1,
    "thumbnail": "https://via.placeholder.com/300?text=Galaxy+S24",
    "slug": "samsung-galaxy-s24"
  }'
```

**Response (201):**
```json
{
  "success": true,
  "message": "Product created successfully",
  "data": {
    "id": 9,
    "name": "Samsung Galaxy S24",
    "description": "High-end Android smartphone",
    "price": 899.99,
    "stock": 40,
    "thumbnail": "https://via.placeholder.com/300?text=Galaxy+S24",
    "slug": "samsung-galaxy-s24",
    "category": {
      "id": 1,
      "name": "Electronics",
      "description": "Electronic devices and gadgets",
      "slug": "electronics",
      "created_at": "2024-01-01T00:00:00Z",
      "updated_at": "2024-01-01T00:00:00Z"
    },
    "created_at": "2024-01-01T12:00:00Z",
    "updated_at": "2024-01-01T12:00:00Z"
  }
}
```

---

### PUT /products/{id}

Update a product.

**Request:**
```bash
curl -X PUT http://localhost:8000/api/products/1 \
  -H "Authorization: Bearer your_token" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json" \
  -d '{
    "price": 899.99,
    "stock": 45
  }'
```

**Response (200):**
```json
{
  "success": true,
  "message": "Product updated successfully",
  "data": {
    "id": 1,
    "name": "iPhone 15",
    "description": "Latest Apple iPhone with advanced features",
    "price": 899.99,
    "stock": 45,
    "thumbnail": "https://via.placeholder.com/300?text=iPhone+15",
    "slug": "iphone-15",
    "category": {
      "id": 1,
      "name": "Electronics",
      "description": "Electronic devices and gadgets",
      "slug": "electronics",
      "created_at": "2024-01-01T00:00:00Z",
      "updated_at": "2024-01-01T00:00:00Z"
    },
    "created_at": "2024-01-01T00:00:00Z",
    "updated_at": "2024-01-01T12:00:00Z"
  }
}
```

---

### DELETE /products/{id}

Delete a product.

**Request:**
```bash
curl -X DELETE http://localhost:8000/api/products/1 \
  -H "Authorization: Bearer your_token" \
  -H "Accept: application/json"
```

**Response (200):**
```json
{
  "success": true,
  "message": "Product deleted successfully",
  "data": null
}
```

---

## 🏷️ Category Endpoints

### GET /categories

List all categories.

**Request:**
```bash
curl -X GET "http://localhost:8000/api/categories?page=1&per_page=15" \
  -H "Authorization: Bearer your_token" \
  -H "Accept: application/json"
```

**Response (200):**
```json
{
  "success": true,
  "message": "Categories retrieved successfully",
  "data": [
    {
      "id": 1,
      "name": "Electronics",
      "description": "Electronic devices and gadgets",
      "slug": "electronics",
      "created_at": "2024-01-01T00:00:00Z",
      "updated_at": "2024-01-01T00:00:00Z"
    }
  ],
  "meta": {
    "current_page": 1,
    "per_page": 15,
    "total": 5,
    "last_page": 1
  }
}
```

---

### GET /categories/{id}

Get a single category.

**Request:**
```bash
curl -X GET http://localhost:8000/api/categories/1 \
  -H "Authorization: Bearer your_token" \
  -H "Accept: application/json"
```

**Response (200):**
```json
{
  "success": true,
  "message": "Category retrieved successfully",
  "data": {
    "id": 1,
    "name": "Electronics",
    "description": "Electronic devices and gadgets",
    "slug": "electronics",
    "created_at": "2024-01-01T00:00:00Z",
    "updated_at": "2024-01-01T00:00:00Z"
  }
}
```

---

### POST /categories

Create a new category.

**Request:**
```bash
curl -X POST http://localhost:8000/api/categories \
  -H "Authorization: Bearer your_token" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json" \
  -d '{
    "name": "Furniture",
    "description": "Home furniture items",
    "slug": "furniture"
  }'
```

**Response (201):**
```json
{
  "success": true,
  "message": "Category created successfully",
  "data": {
    "id": 6,
    "name": "Furniture",
    "description": "Home furniture items",
    "slug": "furniture",
    "created_at": "2024-01-01T12:00:00Z",
    "updated_at": "2024-01-01T12:00:00Z"
  }
}
```

---

### PUT /categories/{id}

Update a category.

**Request:**
```bash
curl -X PUT http://localhost:8000/api/categories/1 \
  -H "Authorization: Bearer your_token" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json" \
  -d '{
    "description": "Updated description"
  }'
```

**Response (200):**
```json
{
  "success": true,
  "message": "Category updated successfully",
  "data": {
    "id": 1,
    "name": "Electronics",
    "description": "Updated description",
    "slug": "electronics",
    "created_at": "2024-01-01T00:00:00Z",
    "updated_at": "2024-01-01T12:00:00Z"
  }
}
```

---

### DELETE /categories/{id}

Delete a category.

**Request:**
```bash
curl -X DELETE http://localhost:8000/api/categories/1 \
  -H "Authorization: Bearer your_token" \
  -H "Accept: application/json"
```

**Response (200):**
```json
{
  "success": true,
  "message": "Category deleted successfully",
  "data": null
}
```

---

## 📋 Order Endpoints

### GET /orders

List all orders.

**Query Parameters:**
- `page` (int, default: 1)
- `per_page` (int, default: 15)
- `user_id` (int, optional)

**Request:**
```bash
curl -X GET "http://localhost:8000/api/orders?page=1&per_page=15" \
  -H "Authorization: Bearer your_token" \
  -H "Accept: application/json"
```

**Response (200):**
```json
{
  "success": true,
  "message": "Orders retrieved successfully",
  "data": [
    {
      "id": 1,
      "user_id": 1,
      "status": "pending",
      "total_price": 1099.98,
      "notes": "Delivery to home",
      "user": {
        "id": 1,
        "name": "Test User",
        "email": "test@example.com",
        "created_at": "2024-01-01T00:00:00Z",
        "updated_at": "2024-01-01T00:00:00Z"
      },
      "order_items": [
        {
          "id": 1,
          "order_id": 1,
          "product_id": 1,
          "quantity": 1,
          "price": 999.99,
          "product": {
            "id": 1,
            "name": "iPhone 15",
            "description": "Latest Apple iPhone",
            "price": 999.99,
            "stock": 50,
            "thumbnail": "https://via.placeholder.com/300",
            "slug": "iphone-15",
            "category": {
              "id": 1,
              "name": "Electronics",
              "description": "Electronic devices",
              "slug": "electronics",
              "created_at": "2024-01-01T00:00:00Z",
              "updated_at": "2024-01-01T00:00:00Z"
            },
            "created_at": "2024-01-01T00:00:00Z",
            "updated_at": "2024-01-01T00:00:00Z"
          },
          "created_at": "2024-01-01T00:00:00Z",
          "updated_at": "2024-01-01T00:00:00Z"
        }
      ],
      "created_at": "2024-01-01T00:00:00Z",
      "updated_at": "2024-01-01T00:00:00Z"
    }
  ],
  "meta": {
    "current_page": 1,
    "per_page": 15,
    "total": 1,
    "last_page": 1
  }
}
```

---

### GET /orders/{id}

Get a single order.

**Request:**
```bash
curl -X GET http://localhost:8000/api/orders/1 \
  -H "Authorization: Bearer your_token" \
  -H "Accept: application/json"
```

**Response (200):** Same as list response for single order.

---

### POST /orders

Create a new order.

**Request:**
```bash
curl -X POST http://localhost:8000/api/orders \
  -H "Authorization: Bearer your_token" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json" \
  -d '{
    "status": "pending",
    "total_price": 1099.98,
    "notes": "Delivery to home",
    "items": [
      {
        "product_id": 1,
        "quantity": 1,
        "price": 999.99
      },
      {
        "product_id": 2,
        "quantity": 1,
        "price": 99.99
      }
    ]
  }'
```

**Response (201):** Order with items.

---

### PUT /orders/{id}

Update an order.

**Request:**
```bash
curl -X PUT http://localhost:8000/api/orders/1 \
  -H "Authorization: Bearer your_token" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json" \
  -d '{
    "status": "completed",
    "notes": "Order delivered"
  }'
```

**Response (200):** Updated order.

---

### DELETE /orders/{id}

Delete an order.

**Request:**
```bash
curl -X DELETE http://localhost:8000/api/orders/1 \
  -H "Authorization: Bearer your_token" \
  -H "Accept: application/json"
```

**Response (200):**
```json
{
  "success": true,
  "message": "Order deleted successfully",
  "data": null
}
```

---

## ❌ Error Responses

### Validation Error (400)
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": {
    "email": ["Email already exists"],
    "price": ["Price must be a number"]
  }
}
```

### Unauthorized (401)
```json
{
  "success": false,
  "message": "Invalid credentials",
  "errors": {}
}
```

### Not Found (404)
```json
{
  "success": false,
  "message": "Product not found",
  "errors": {}
}
```

### Server Error (500)
```json
{
  "success": false,
  "message": "An error occurred",
  "errors": {
    "error": "Internal server error"
  }
}
```

---

## 🔑 HTTP Status Codes

| Code | Meaning |
|------|---------|
| 200 | OK - Request successful |
| 201 | Created - Resource created |
| 400 | Bad Request - Validation error |
| 401 | Unauthorized - Missing/invalid token |
| 404 | Not Found - Resource doesn't exist |
| 500 | Server Error - Internal error |

---

## 📝 Notes

- All timestamps are in ISO 8601 format
- Prices are formatted as decimals
- All protected endpoints require Bearer token
- Pagination defaults to 15 items per page
- Responses include metadata for paginated results
