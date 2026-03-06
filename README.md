# 📚 Book Catalog API

A RESTful API for managing a book catalog with JWT-based authentication, built with Node.js, Express, and MongoDB.

## 🚀 Setup & Installation

### 1. Clone and Install
```bash
git clone <your-repo-url>
cd backend-module
npm install
```

### 2. Configure Environment
```bash
cp .env.example .env
# Fill in your MONGO_URI and JWT_SECRET
```

### 3. Run the Server
```bash
npm run dev    # Development (nodemon)
npm start      # Production
```

---

## 📁 Folder Structure
```
backend-module/
├── controllers/
│   ├── bookController.js
│   └── userController.js
├── models/
│   ├── Book.js
│   └── User.js
├── routes/
│   ├── bookRoutes.js
│   └── userRoutes.js
├── middleware/
│   ├── authMiddleware.js
│   └── validateMiddleware.js
├── config/
│   └── db.js
├── .env.example
├── .gitignore
├── package.json
└── server.js
```

---

## 🔐 Environment Variables
| Variable | Description |
|----------|-------------|
| `PORT` | Server port (default: 5000) |
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret key for JWT signing |
| `JWT_EXPIRES_IN` | Token expiry (default: 7d) |

---

## 📡 API Endpoints

### User Module
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/users/register` | ❌ | Register a new user |
| POST | `/api/users/login` | ❌ | Login and receive JWT token |

### Book Module
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/books` | ❌ | Get all books |
| GET | `/api/books/:id` | ❌ | Get a book by ID |
| POST | `/api/books` | ✅ | Create a new book |
| PUT | `/api/books/:id` | ✅ | Update a book |
| DELETE | `/api/books/:id` | ✅ | Delete a book |

---

## 🧪 Postman Testing Flow

**Step 1 – Register**
```json
POST /api/users/register
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "Password123"
}
```

**Step 2 – Login (copy the token from response)**
```json
POST /api/users/login
{
  "email": "john@example.com",
  "password": "Password123"
}
```

**Step 3 – Create Book (use token in Authorization header)**
```
Authorization: Bearer <your_token>

POST /api/books
{
  "title": "Atomic Habits",
  "author": "James Clear",
  "genre": "Self-Help",
  "price": 499,
  "inStock": true
}
```

---

## ✅ Features
- JWT-based authentication
- Password hashing with bcryptjs
- Input validation with express-validator
- Rate limiting (100 req/15min)
- Standardized JSON responses
- Meaningful HTTP status codes
- Modular folder structure
- Environment variable configuration
- Global error handling
- 404 route handling
