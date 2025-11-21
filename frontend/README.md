# Role-based Task Management - Frontend

A simple React frontend for interacting with the Role-based Task Management API.

## Features

- User registration and login
- JWT token handling with localStorage
- Protected dashboard view
- Create, read, update, and delete tasks
- Role-based UI (Admin can delete tasks)
- Friendly error/success notifications

## Tech Stack

- React 18
- Vite
- Axios

## Getting Started

1. Install dependencies
```bash
npm install
```

2. Run the development server
```bash
npm run dev
```

The app runs at `http://localhost:5173`.

## Environment Variables

Create a `.env` file (optional) to override the API URL:

```env
VITE_API_URL=http://localhost:5000/api/v1
```

## Build for Production

```bash
npm run build
```

The optimized build is output to the `dist` folder.

