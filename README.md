# Scalable REST API with Authentication & Role-Based Access

A full-stack application featuring a scalable REST API backend with JWT authentication, role-based access control (RBAC), and a React frontend for testing.

## Features

### Backend
- User registration & login with JWT authentication
- Password hashing with bcrypt
- Role-based access control (User & Admin)
- CRUD APIs for tasks
- API versioning (v1)
- Input validation & sanitization
- Swagger API documentation
- Error handling middleware
- MongoDB integration

### Frontend
- React UI to test the APIs
- Register & login users
- View protected dashboard (JWT required)
- Perform CRUD actions on tasks
- Display error/success responses

## Project Structure

```
Backend-Project-/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── docs/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   └── server.js
│   ├── .env
│   ├── .env.example
│   ├── package.json
│   └── README.md
└── frontend/
    ├── src/
    ├── package.json
    └── README.md
```

## Getting Started

### Backend
```bash
cd backend
npm install
cp .env.example .env  # Update values inside
npm run dev
```

API available at `http://localhost:5000` with Swagger docs at `/api-docs`.

### Frontend
```bash
cd frontend
npm install
npm run dev
```

Frontend runs on `http://localhost:5173`.

## Deployment Notes

- Stateless JWT authentication makes horizontal scaling straightforward.
- Use MongoDB Atlas or managed databases for production.
- Add Redis for caching, rate limiting, or JWT blacklisting if needed.
- Containerize with Docker and orchestrate using Kubernetes for large-scale setups.

## License

ISC