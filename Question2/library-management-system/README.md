# Library Management System API

A complete Library Management System backend built with Node.js, Express.js, MongoDB (Mongoose), JWT Authentication, and Role-Based Access Control (RBAC).

## Project Overview

This API provides a comprehensive solution for managing a library's operations including:

- **Authentication** - User registration, login, profile management, and password reset
- **Book Management** - Search and browse the library catalog
- **Borrowing System** - Borrow, return, and renew books
- **Catalog Management** - Add, update, and delete books (librarian/admin)
- **Member Management** - View members, suspend/activate accounts (librarian/admin)
- **Overdue Tracking** - View all overdue borrowings (librarian/admin)

## User Roles

| Role | Description |
|------|-------------|
| **member** | Regular library member. Can borrow/return/renew books and view books. |
| **librarian** | Library staff. All member permissions plus catalog management, member management, and overdue tracking. |
| **admin** | Full system access. All permissions including member status management. |

## Setup Instructions

### Prerequisites

- Node.js (v16 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

### Installation

1. Clone the repository or navigate to the project directory:

```bash
cd library-management-system
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file from the example:

```bash
cp .env.example .env
```

4. Edit `.env` and add your MongoDB connection URI:

```env
MONGODB_URI=mongodb://localhost:27017/library-management
JWT_SECRET=your_strong_secret_key_here
JWT_EXPIRES_IN=7d
PORT=5000
NODE_ENV=development
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `MONGODB_URI` | MongoDB connection string | `mongodb://localhost:27017/library-management` |
| `JWT_SECRET` | Secret key for JWT token signing | (required) |
| `JWT_EXPIRES_IN` | JWT token expiration duration | `7d` |
| `PORT` | Server port | `5000` |
| `NODE_ENV` | Environment mode | `development` |

## How to Run the Seed Script

The seed script creates the required admin and librarian accounts, along with sample books.

```bash
npm run seed
```

### Seeded Accounts

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@library.com | Admin@1234 |
| Librarian | libarian@library.com | Lib@1234 |

## How to Start the Server

### Production mode:

```bash
npm start
```

### Development mode (with auto-restart):

```bash
npm run dev
```

The server will start at: **http://localhost:5000**

## API Endpoint Documentation

### Authentication

| Method | Endpoint | Auth | Roles | Description |
|--------|----------|------|-------|-------------|
| POST | `/api/auth/register` | No | Public | Register a new member |
| POST | `/api/auth/login` | No | Public | Login and get JWT token |
| GET | `/api/auth/profile` | Yes | All | Get authenticated user's profile |
| PATCH | `/api/auth/profile` | Yes | All | Update authenticated user's profile |
| PATCH | `/api/auth/reset-password` | Yes | All | Reset authenticated user's password |

### Books

| Method | Endpoint | Auth | Roles | Description |
|--------|----------|------|-------|-------------|
| GET | `/api/books?search=&category=&author=&page=&limit=` | Yes | All | Search and browse books |

### Borrowing

| Method | Endpoint | Auth | Roles | Description |
|--------|----------|------|-------|-------------|
| POST | `/api/borrow` | Yes | member | Borrow a book |
| GET | `/api/borrow?status=&page=&limit=` | Yes | All | View borrow history |
| PATCH | `/api/borrow/:id/return` | Yes | All | Return a borrowed book |
| PATCH | `/api/borrow/:id/renew` | Yes | All | Renew a borrowed book |
| GET | `/api/borrow/overdue` | Yes | librarian, admin | View overdue borrowings |

### Catalog Management

| Method | Endpoint | Auth | Roles | Description |
|--------|----------|------|-------|-------------|
| POST | `/api/catalog` | Yes | librarian, admin | Add a new book |
| PATCH | `/api/catalog/:id` | Yes | librarian, admin | Update a book |
| DELETE | `/api/catalog/:id` | Yes | librarian, admin | Delete a book |

### Member Management

| Method | Endpoint | Auth | Roles | Description |
|--------|----------|------|-------|-------------|
| GET | `/api/members?status=&role=&page=&limit=` | Yes | librarian, admin | View all members |
| PATCH | `/api/members/:id/status` | Yes | librarian, admin | Suspend/activate a member |

## Role Matrix

| Feature | member | librarian | admin |
|---------|--------|-----------|-------|
| Register | ✓ | - | - |
| Login | ✓ | ✓ | ✓ |
| View Profile | ✓ | ✓ | ✓ |
| Update Profile | ✓ | ✓ | ✓ |
| Reset Password | ✓ | ✓ | ✓ |
| Search Books | ✓ | ✓ | ✓ |
| Borrow Book | ✓ | - | - |
| View Borrow History | ✓ | ✓ | ✓ |
| Return Book | ✓ | ✓ | ✓ |
| Renew Book | ✓ | - | - |
| Add Book to Catalog | - | ✓ | ✓ |
| Update Book | - | ✓ | ✓ |
| Delete Book | - | ✓ | ✓ |
| View All Members | - | ✓ | ✓ |
| Suspend/Activate Member | - | ✓ | ✓ |
| View Overdue Borrowings | - | ✓ | ✓ |

## Postman Collection Usage

1. Open Postman
2. Import the collection from `postman/Library-Management-System.postman_collection.json`
3. Set up a Postman environment with a `token` variable
4. Use the Login request to get a token — it will be automatically set via the test script
5. All authenticated requests will use the `{{token}}` variable

## API Response Format

### Success Response

```json
{
  "success": true,
  "message": "Operation successful",
  "data": {}
}
```

### Error Response

```json
{
  "success": false,
  "message": "Human readable error message"
}
```

### Validation Error Response

```json
{
  "success": false,
  "message": "Validation failed",
  "errors": ["Email is required", "Password must be at least 6 characters"]
}
```

## Security

- Passwords are hashed using bcryptjs
- JWT tokens for authentication
- Helmet for HTTP security headers
- CORS enabled
- Rate limiting (100 requests per 15 minutes per IP)
- Input validation with express-validator
- Protected routes with role-based access control

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JSON Web Tokens (JWT)
- **Password Hashing**: bcryptjs
- **Validation**: express-validator
- **Security**: helmet, cors, express-rate-limit
