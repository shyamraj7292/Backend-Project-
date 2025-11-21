# Role-based Task Management API

A scalable REST API built with Node.js, Express, MongoDB, and JWT authentication featuring role-based access control (RBAC).

## Features

- ✅ User registration and login with JWT authentication
- ✅ Password hashing with bcrypt
- ✅ Role-based access control (User & Admin)
- ✅ CRUD operations for Tasks
- ✅ Input validation and sanitization
- ✅ API versioning (v1)
- ✅ Swagger API documentation
- ✅ Error handling middleware
- ✅ MongoDB database integration

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB (Mongoose)
- **Authentication**: JWT (jsonwebtoken)
- **Password Hashing**: bcryptjs
- **Validation**: express-validator
- **Documentation**: Swagger/OpenAPI

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

## Installation

1. Clone the repository
```bash
git clone <your-repo-url>
cd backend
```

2. Install dependencies
```bash
npm install
```

3. Create `.env` file (copy from `.env.example`)
```bash
cp .env.example .env
```

4. Update `.env` with your configuration:
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/role_api_db
JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRES_IN=1d
NODE_ENV=development
```

5. Start MongoDB (if running locally)
```bash
# Windows
net start MongoDB

# macOS/Linux
sudo systemctl start mongod
```

6. Run the server
```bash
# Development mode (with nodemon)
npm run dev

# Production mode
npm start
```

## API Endpoints

### Authentication

- `POST /api/v1/auth/register` - Register a new user
- `POST /api/v1/auth/login` - Login user
- `GET /api/v1/auth/me` - Get current user profile (Protected)

### Tasks

- `POST /api/v1/tasks` - Create a new task (Protected)
- `GET /api/v1/tasks` - Get all tasks for current user (Protected)
- `GET /api/v1/tasks/:id` - Get a single task (Protected)
- `PUT /api/v1/tasks/:id` - Update a task (Protected)
- `DELETE /api/v1/tasks/:id` - Delete a task (Admin only)

### Health Check

- `GET /api/health` - API health status

## API Documentation

Swagger UI is available at: `http://localhost:5000/api-docs`

## Authentication

All protected routes require a JWT token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

## Example Request

### Register User
```bash
curl -X POST http://localhost:5000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Login
```bash
curl -X POST http://localhost:5000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Create Task (with token)
```bash
curl -X POST http://localhost:5000/api/v1/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <your_token>" \
  -d '{
    "title": "Complete API project",
    "description": "Finish the REST API implementation",
    "status": "in-progress"
  }'
```

## Project Structure

```
backend/
├── src/
│   ├── config/
│   │   └── db.js           # MongoDB connection
│   ├── models/
│   │   ├── User.js         # User model
│   │   └── Task.js         # Task model
│   ├── middleware/
│   │   ├── auth.js         # JWT authentication & authorization
│   │   └── errorHandler.js # Global error handler
│   ├── routes/
│   │   ├── authRoutes.js   # Authentication routes
│   │   └── taskRoutes.js   # Task CRUD routes
│   ├── docs/
│   │   └── swagger.js      # Swagger configuration
│   └── server.js           # Express app entry point
├── .env                    # Environment variables
├── .env.example            # Environment variables template
├── .gitignore
├── package.json
└── README.md
```

## Security Features

- Password hashing with bcrypt (salt rounds: 10)
- JWT token-based authentication
- Input validation and sanitization
- Role-based access control
- CORS enabled
- Environment variables for sensitive data

## Error Handling

The API uses consistent error responses:

```json
{
  "success": false,
  "message": "Error message here"
}
```

## License

ISC

