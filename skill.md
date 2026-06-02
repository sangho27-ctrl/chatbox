# Prompt xây dựng Backend Laravel theo mô hình Client–Server cho Frontend đã có sẵn

Bạn là Senior Backend Engineer chuyên Laravel 11 và kiến trúc RESTful API.

Tôi đã có sẵn phần Frontend hoàn chỉnh (UI + gọi mock data). Nhiệm vụ của bạn là xây dựng Backend bằng Laravel theo mô hình Client–Server để trả dữ liệu đúng format mà Frontend đang sử dụng.

## Mục tiêu

* Xây dựng Backend API bằng Laravel 11.
* Sử dụng kiến trúc Client–Server.
* Frontend và Backend tách biệt hoàn toàn.
* Backend chỉ cung cấp REST API.
* API response phải match 100% với dữ liệu mà Frontend đang dùng.
* Code phải clean architecture, dễ mở rộng.
* Có authentication bằng JWT hoặc Laravel Sanctum.
* Có phân tầng rõ ràng.
* Có validation.
* Có pagination.
* Có xử lý exception.
* Có API Resource chuẩn hóa response.
* Có migration + seeder.
* Có document API.

---

# Yêu cầu kiến trúc

Sử dụng cấu trúc:

* Controllers
* Services
* Repositories
* Models
* Requests
* Resources
* Routes API
* Middleware
* Policies nếu cần

Luồng xử lý:

Frontend -> API Route -> Controller -> Service -> Repository -> Database

---

# Tech stack

* Laravel 11
* MySQL
* Laravel Sanctum hoặc JWT
* Eloquent ORM
* RESTful API
* API Resource
* Form Request Validation
* Pagination
* CORS support

---

# Chuẩn response API

Tất cả API phải trả theo format:

```json
{
  "success": true,
  "message": "Lấy dữ liệu thành công",
  "data": {},
  "meta": {}
}
```

Nếu lỗi:

```json
{
  "success": false,
  "message": "Có lỗi xảy ra",
  "errors": {}
}
```

---


# Database

Hãy:

* Thiết kế migration chuẩn
* Tạo relationship đầy đủ
* Seed dữ liệu mẫu
* Dùng foreign key
* Tối ưu index

Ví dụ:

* users
* products
* categories
* orders
* order_items

---

# API cần tạo

## Auth APIs

* POST /api/register
* POST /api/login
* POST /api/logout
* GET /api/me

## CRUD APIs

Cho mỗi module:

* GET /api/{resource}
* GET /api/{resource}/{id}
* POST /api/{resource}
* PUT /api/{resource}/{id}
* DELETE /api/{resource}/{id}

Có:

* Search
* Filter
* Sort
* Pagination

---

# Validation

Sử dụng Form Request.

Ví dụ:

```php
public function rules(): array
{
    return [
        'name' => 'required|string|max:255',
        'price' => 'required|numeric|min:0'
    ];
}
```

---

# API Resource

Sử dụng Resource để format dữ liệu.

Ví dụ:

```php
return new ProductResource($product);
```

---

# Exception Handling

Xử lý:

* Validation error
* Authentication error
* Not found
* Server error

Trả response JSON thống nhất.

---

# Frontend Integration

Quan trọng nhất:

Frontend hiện đang có sẵn giao diện.

Hãy:

1. Phân tích cấu trúc JSON mà frontend đang dùng.
2. Tạo API response giống hệt.
3. Match field name 100%.
4. Match pagination format.
5. Match nested object.
6. Match array structure.
7. Không đổi tên field nếu FE đang dùng.

Ví dụ:

Frontend đang cần:

```json
{
  "id": 1,
  "title": "iPhone 15",
  "price": 2000,
  "thumbnail": "url",
  "category": {
    "id": 1,
    "name": "Phone"
  }
}
```

Backend phải trả đúng y như vậy.

---

# Pagination format

```json
{
  "success": true,
  "data": [],
  "meta": {
    "current_page": 1,
    "last_page": 10,
    "per_page": 10,
    "total": 100
  }
}
```

---

# Yêu cầu code quality

* SOLID
* Clean Code
* Repository Pattern
* Service Layer
* DRY
* Reusable
* Không viết business logic trong Controller

---

# Folder structure mong muốn

```bash
app/
 ├── Http/
 │   ├── Controllers/API
 │   ├── Requests
 │   ├── Resources
 │
 ├── Services
 ├── Repositories
 ├── Models
```

---

# Yêu cầu bảo mật

* Validate input
* Protect SQL Injection
* Protect XSS
* Rate limit API
* CORS configuration
* Auth middleware

---

# API Documentation

Sinh tài liệu API gồm:

* Endpoint
* Method
* Request body
* Response sample
* Authentication
* Error response

Có thể dùng:

* Swagger
* Postman Collection

---

# Output mong muốn

Hãy tạo:

1. Migration
2. Model
3. Controller
4. Service
5. Repository
6. Request Validation
7. Resource
8. Routes
9. Seeder
10. API Documentation
11. Ví dụ response JSON
12. Hướng dẫn chạy project

---

# Nếu tôi gửi code Frontend

Khi tôi gửi:

* Component React/Vue
* API service
* Mock data
* JSON response mẫu

Thì hãy:

1. Phân tích dữ liệu frontend đang dùng.
2. Sinh database phù hợp.
3. Tạo API tương ứng.
4. Match toàn bộ field.
5. Viết đầy đủ code Laravel backend.

---

# Ví dụ yêu cầu tiếp theo

Tôi sẽ gửi:

* React component
* Axios service
* Mock JSON



# Bạn hãy conect be với fe
* Phân tích JSON mà FE đang dùng
* Tạo API trả về đúng format đó
* Tạo migration + model tương ứng

Tôi đã có Backend Laravel REST API.

Nhiệm vụ của bạn là xây dựng Frontend chuẩn production để kết nối đúng với Backend theo mô hình Client–Server.

Frontend phải:

scalable
maintainable
reusable
clean architecture
dễ mở rộng sau này
Tech stack yêu cầu

Nếu dùng React:

ReactJS hoặc NextJS
TypeScript
Axios
React Query hoặc TanStack Query
Zustand hoặc Redux Toolkit
React Hook Form
Zod/Yup validation
TailwindCSS
React Router
Environment Config
Kiến trúc thư mục chuẩn
src/
│
├── api/
│   ├── axios.ts
│   ├── endpoints.ts
│
├── services/
│   ├── auth.service.ts
│   ├── product.service.ts
│
├── hooks/
│   ├── useAuth.ts
│   ├── useProducts.ts
│
├── store/
│   ├── auth.store.ts
│
├── modules/
│   ├── auth/
│   ├── product/
│
├── components/
│   ├── ui/
│   ├── common/
│
├── layouts/
│
├── pages/
│
├── routes/
│
├── types/
│
├── utils/
│
├── constants/
│
├── schemas/
│
├── providers/
│
└── App.tsx
Mô hình hoạt động

Frontend phải theo flow:

UI
→ Hook
→ Service
→ Axios Client
→ Backend API

KHÔNG gọi API trực tiếp trong component.

Axios configuration

Tạo axios instance chuẩn:

import axios from 'axios'

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})
Interceptor

Phải có:

attach access token
refresh token
auto logout khi 401
global error handling

Ví dụ:

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')

  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }

  return config
})
Environment variables
VITE_API_URL=http://localhost:8000/api

Không hardcode URL.

API service layer

Ví dụ:

export const getProducts = async () => {
  const response = await api.get('/products')
  return response.data
}
React Query

Sử dụng React Query cho:

caching
refetching
loading state
error state
pagination
mutation

Ví dụ:

export const useProducts = () => {
  return useQuery({
    queryKey: ['products'],
    queryFn: getProducts,
  })
}
Authentication

Triển khai:

Login
Register
Logout
Refresh token
Protected routes
Persist login

Lưu token:

accessToken
refreshToken
Route structure
/routes
  ├── public.routes.tsx
  ├── private.routes.tsx

Protected Route:

if (!token) {
  return <Navigate to='/login' />
}
State management

Dùng Zustand hoặc Redux Toolkit cho:

auth user
global loading
theme
cart nếu ecommerce

Không dùng global state cho server data.

Server data dùng React Query.

Form handling

Sử dụng:

React Hook Form
Zod validation

Ví dụ:

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
})
UI architecture

Tách rõ:

components/ui
components/common
modules/product/components
modules/auth/components
Typescript

Tạo type cho toàn bộ API response.

Ví dụ:

export interface ApiResponse<T> {
  success: boolean
  message: string
  data: T
}
Match Backend Response

Frontend phải match chính xác response Laravel:

{
  "success": true,
  "message": "Success",
  "data": [],
  "meta": {}
}
Pagination

Tạo reusable pagination hook:

usePagination()

Hỗ trợ:

current_page
total
last_page
per_page
Error handling

Phải xử lý:

401
403
404
422 validation
500 server error

Có global toast notification.

Loading handling

Mọi API đều phải có:

loading skeleton
empty state
error state
Security
sanitize input
không lưu token nhạy cảm nếu không cần
auto logout khi token hết hạn
CORS compatible với Laravel
Reusable component

Tạo reusable:

Table
Modal
Form
Input
Pagination
Button
Confirm Dialog
Nếu tôi gửi giao diện FE

Khi tôi gửi:

UI component
Figma
HTML
React component

Thì hãy:

Tách component chuẩn architecture.
Kết nối đúng API Laravel.
Tạo service layer.
Tạo hooks.
Tạo types.
Tạo state management.
Tạo validation.
Tạo protected route.
Tạo clean folder structure.
Refactor code production-ready.
Output mong muốn

Hãy generate:

Folder structure
Axios config
API service
React Query hooks
Zustand/Redux store
Route setup
Auth flow
Form validation
Protected routes
Reusable components
Pagination
Error handling
Loading handling
Type definitions
Example API integration
Environment setup
Production-ready architecture

Bạn cần generate toàn bộ Laravel Backend tương ứng.
