# 🚀 Quick Reference Guide

## ⚡ Start Server (30 seconds)

```bash
cd backend
php artisan serve
```

Visit: `http://localhost:8000`

---

## 🔑 Test Account

```
Email: test@example.com
Password: password
```

---

## 🧪 Quick Test

### 1. Login & Get Token
```bash
curl -X POST http://localhost:8000/api/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password"}'
```

Copy the `token` from response.

### 2. Get Current User
```bash
curl -X GET http://localhost:8000/api/me \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Accept: application/json"
```

### 3. List Products
```bash
curl -X GET http://localhost:8000/api/products \
  -H "Authorization: Bearer YOUR_TOKEN"
```

---

## 📚 Main Files

| File | Purpose |
|------|---------|
| `README.md` | Overview |
| `API_DOCUMENTATION.md` | Full API reference |
| `SETUP_INSTRUCTIONS.md` | Installation guide |
| `POSTMAN_COLLECTION.json` | Postman import |

---

## 🔗 API Routes (24 Total)

### Auth
- `POST /api/register` - New user
- `POST /api/login` - Get token
- `GET /api/me` - Current user
- `POST /api/logout` - Logout

### Products
- `GET /api/products` - List
- `GET /api/products/{id}` - Show
- `POST /api/products` - Create
- `PUT /api/products/{id}` - Update
- `DELETE /api/products/{id}` - Delete

### Categories
- `GET /api/categories` - List
- `GET /api/categories/{id}` - Show
- `POST /api/categories` - Create
- `PUT /api/categories/{id}` - Update
- `DELETE /api/categories/{id}` - Delete

### Orders
- `GET /api/orders` - List
- `GET /api/orders/{id}` - Show
- `POST /api/orders` - Create
- `PUT /api/orders/{id}` - Update
- `DELETE /api/orders/{id}` - Delete

---

## 💾 Database

### Tables
- users (1 test user)
- categories (5)
- products (8)
- orders
- order_items
- personal_access_tokens

---

## 🛠️ Common Commands

```bash
# Start server
php artisan serve

# Run migrations
php artisan migrate

# Seed database
php artisan db:seed

# Clear cache
php artisan cache:clear

# Tinker (debugging)
php artisan tinker
```

---

## 📋 Response Format

### Success
```json
{
  "success": true,
  "message": "Message",
  "data": {}
}
```

### Paginated
```json
{
  "success": true,
  "data": [],
  "meta": {
    "current_page": 1,
    "per_page": 15,
    "total": 100,
    "last_page": 7
  }
}
```

### Error
```json
{
  "success": false,
  "message": "Error",
  "errors": {}
}
```

---

## 🔒 Headers Required

```
Authorization: Bearer token
Accept: application/json
Content-Type: application/json
```

---

## 🎯 Project Structure

```
backend/
├── app/
│   ├── Http/Controllers/Api/ (4 controllers)
│   ├── Services/ (4 services)
│   ├── Repositories/ (5 repos)
│   └── Models/ (5 models)
├── database/
│   ├── migrations/
│   └── seeders/
├── routes/api.php
├── README.md
├── API_DOCUMENTATION.md
├── SETUP_INSTRUCTIONS.md
└── POSTMAN_COLLECTION.json
```

---

## ✨ Features

✅ Sanctum Authentication
✅ CRUD Operations
✅ Pagination & Filters
✅ Input Validation
✅ Error Handling
✅ Standardized Responses
✅ Database Relationships
✅ Clean Architecture

---

## 🧪 Testing

### Import to Postman
1. Open Postman
2. Click "Import"
3. Select `POSTMAN_COLLECTION.json`
4. Replace `{token}` with actual token
5. Test endpoints

---

## 📞 Documentation

- **Full Docs:** See `README.md`
- **API Ref:** See `API_DOCUMENTATION.md`
- **Setup:** See `SETUP_INSTRUCTIONS.md`
- **Status:** See `IMPLEMENTATION_COMPLETE.md`

---

## 🚀 Ready to Go

Everything is set up and ready to use!

```bash
cd backend
php artisan serve
# Server at http://localhost:8000 ✅
```

---

**Questions?** Check the documentation files!
