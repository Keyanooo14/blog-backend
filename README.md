# Pet Pixel Pulse - Backend API

Backend server for the Pet Pixel Pulse blog with admin authentication and post management.

## Features

- JWT-based authentication
- RESTful API for blog posts (CRUD)
- bcrypt password hashing
- CORS protection
- JSON file storage (easily upgradeable)

## Installation

```bash
npm install
```

## Setup

1. Initialize the database with admin credentials:
```bash
npm run seed
```

This creates:
- Admin user (username: `admin`, password: `admin123`)
- 3 sample blog posts

## Running

**Development:**
```bash
npm run dev
```

**Production:**
```bash
npm start
```

Server runs on `http://localhost:5000`

## API Endpoints

### Authentication
- `POST /api/auth/login` - Login with username/password
- `GET /api/auth/verify` - Verify JWT token
- `POST /api/auth/logout` - Logout

### Blog Posts
- `GET /api/posts` - Get all posts (public)
- `GET /api/posts/:id` - Get single post (public)
- `POST /api/posts` - Create post (admin only)
- `PUT /api/posts/:id` - Update post (admin only)
- `DELETE /api/posts/:id` - Delete post (admin only)

## Default Credentials

- **Username:** `admin`
- **Password:** `admin123`

> ⚠️ Change these credentials in production!

## Environment Variables

Create a `.env` file:

```
PORT=5000
JWT_SECRET=your-secret-key
CORS_ORIGIN=http://localhost:8081
```

## Tech Stack

- Node.js
- Express
- JWT (jsonwebtoken)
- bcryptjs
- CORS
- cookie-parser
