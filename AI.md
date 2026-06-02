Thông tin OpenRouter:

API KEY:
sk-or-v1-ab1...17e

Model sử dụng:
openai/gpt-oss-120b:free

Hãy đóng vai Senior Fullstack Developer và hướng dẫn + code đầy đủ theo clean architecture, production-ready.

Yêu cầu chức năng:

1. Chat realtime kiểu chatbot support
2. UI giống chatbox nổi bên phải màn hình như Vietjet
3. Có:
   - floating button mở chat
   - animation mở/đóng
   - auto scroll xuống cuối
   - loading typing indicator
   - markdown message
   - lưu lịch sử chat
   - timestamp
   - avatar bot/user
   - responsive mobile

4. Frontend React:
   - dùng axios gọi API Laravel
   - component structure rõ ràng
   - custom hooks nếu cần
   - state management đơn giản
   - folder structure scalable
   - dùng MUI

5. Backend Laravel:
   - API route cho chat
   - controller
   - service gọi OpenRouter
   - validate request
   - xử lý error
   - lưu lịch sử chat vào database
   - dùng .env để lưu API KEY
   - clean architecture

6. OpenRouter:
   - hướng dẫn config
   - sử dụng model:
     openai/gpt-oss-120b:free
   - streaming response nếu có
   - context conversation

7. Hãy tạo:
   - migration
   - model
   - controller
   - service
   - API route
   - React components
   - hooks
   - services
   - CSS/MUI styling

8. Hãy giải thích:
   - từng phần hoạt động thế nào
   - data flow React -> Laravel -> OpenRouter
   - cách deploy production

9. Viết code production-ready:
   - clean code
   - reusable
   - scalable
   - comment rõ ràng
   - best practice

10. Bonus:
   - suggest question
   - context memory
   - rate limit
   - typing effect
   - dark mode
   - streaming realtime
   - markdown render

Cấu trúc mong muốn:

Frontend:

src/
 ├── components/chat/
 │    ├── ChatWidget.jsx
 │    ├── ChatHeader.jsx
 │    ├── ChatMessage.jsx
 │    ├── ChatInput.jsx
 │    └── TypingIndicator.jsx
 │
 ├── hooks/
 │    └── useChat.js
 │
 ├── services/
 │    └── chatService.js

Backend:

app/
 ├── Http/Controllers/API/
 │    └── ChatController.php
 │
 ├── Services/
 │    └── OpenRouterService.php

Yêu cầu:
- Giải thích từng bước
- Không bỏ qua phần setup
- Code đầy đủ
- Viết theo kiểu dự án thực tế
- Có ví dụ API response
- Có hướng dẫn test API bằng Postman