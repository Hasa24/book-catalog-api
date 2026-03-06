# Book Catalog API

A RESTful API for managing a book catalog with JWT-based authentication, built with Node.js, Express, and MongoDB.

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
