# Task Management System - Backend

This is the **backend** for the Task Management System.  
It provides **user authentication**, **JWT-based security**, and **task management (CRUD)** using Node.js, TypeScript, Express, and PostgreSQL via Prisma ORM.

---

## **Tech Stack**

- Node.js + TypeScript
- Express.js
- PostgreSQL
- Prisma ORM
- JWT for authentication
- Bcrypt for password hashing
- Postman for testing APIs

---

## **Setup Instructions**

### 1. Clone Repository

```bash
git clone <your-repo-url>
cd backend
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Variables

Create a .env file in the backend/ folder:

```bash
PORT=5000
DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE_NAME"
JWT_SECRET="your_jwt_secret_here"
ACCESS_TOKEN_EXPIRES_IN="15m"
REFRESH_TOKEN_EXPIRES_IN="7d"
```

### 4. Prisma Setup

Generate Prisma client and run migrations:

```bash
npx prisma generate
npx prisma migrate dev --name init
```

### 5. Start Server

```bash
npm run dev
```

The backend will run at http://localhost:5000.

### API Endpoints

#### Auth

```bash
POST /auth/register	{ name, email, password }
```

```bash
POST /auth/login	{ email, password }
```

```bash
POST /auth/refresh	{ token: refreshToken }
```

```bash
POST /auth/logout	{ token: refreshToken }
```

Postman will requires Authorization: Bearer <access_token> header

#### Task

```bash
POST /tasks	Create a new task	{ title, description }
```

```bash
GET /tasks	Get tasks with pagination, search, filter	?page=1&limit=5&search=abc&status=pending
```

```bash
GET /tasks/:id	Get task by ID
```

```bash
PUT /tasks/:id	Update task	{ title, description, status }
```

```bash
DELETE /tasks/:id	Delete task	-
```

```bash
PATCH /tasks/:id/toggle	Toggle status between pending and done	-
Middleware
```

### Testing

Use Postman to test all endpoints.

#### Import Postman collections:

Auth → Register, Login, Refresh, Logout

Tasks → CRUD operations with pagination, search, filter, toggle
