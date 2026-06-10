# CLAUDE.md

## Library Management System Backend

Build a complete Library Management System backend using:

* Node.js
* Express.js
* MongoDB (Mongoose)
* JWT Authentication
* Role-Based Access Control (RBAC)

Server must run on:

http://localhost:5000

---

# CURRENT TASK

Your task is ONLY to set up the project structure and implement the code.

DO NOT run the application.

DO NOT connect to MongoDB.

DO NOT execute seed scripts.

DO NOT test endpoints.

DO NOT generate screenshots.

DO NOT attempt to start the server.

I will provide the MongoDB URI later.

Once the URI is added to `.env`, I will manually run and test the endpoints myself.

---

# REQUIRED PROJECT STRUCTURE

Create the following structure:

library-management-system/

├── src/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── validators/
│   ├── services/
│   ├── utils/
│   └── seeds/
│
├── postman/
│
├── .env.example
├── .gitignore
├── package.json
├── server.js
├── seed.js
├── README.md
└── CLAUDE.md

---

# USER ROLES

1. member
2. librarian
3. admin

---

# REQUIRED SEEDED ACCOUNTS

Create a seed script that will create the following users when executed later.

Admin:

Email:
[admin@library.com](mailto:admin@library.com)

Password:
Admin@1234

Role:
admin

---

Librarian:

Email:
[libarian@library.com](mailto:libarian@library.com)

Password:
Lib@1234

Role:
librarian

Important:

Do not change these credentials.

The auto-grader depends on these exact values.

---

# FEATURES

## Authentication

* Login
* Register (member only)
* Get profile
* Update profile
* Reset password

---

## Books

* Search books
* View all books

---

## Borrowing

* Borrow book
* View borrow history
* Return book
* Renew borrowing

---

## Catalog Management

* Add book
* Update book
* Delete book

---

## Member Management

* View all members
* Suspend member
* Activate member
* View overdue borrowings

---

# API ENDPOINTS

Authentication

POST /api/auth/register
POST /api/auth/login
GET /api/auth/profile
PATCH /api/auth/profile
PATCH /api/auth/reset-password

Books

GET /api/books

Borrowing

POST /api/borrow
GET /api/borrow
PATCH /api/borrow/:id/return
PATCH /api/borrow/:id/renew

Catalog

POST /api/catalog
PATCH /api/catalog/:id
DELETE /api/catalog/:id

Members

GET /api/members
PATCH /api/member/:id/status

Overdue

GET /api/borrow/overdue

---

# DATABASE MODELS

## User

Fields:

* name
* email
* password
* role
* status
* phone
* address
* createdAt
* updatedAt

Role values:

* member
* librarian
* admin

Status values:

* active
* suspended

---

## Book

Fields:

* title
* author
* isbn
* category
* description
* totalCopies
* availableCopies
* createdAt
* updatedAt

ISBN must be unique.

---

## Borrow

Fields:

* member
* book
* borrowDate
* dueDate
* returnedDate
* renewCount
* status

Status values:

* borrowed
* returned
* overdue

---

# SECURITY REQUIREMENTS

Use:

* bcryptjs
* jsonwebtoken
* helmet
* cors
* express-rate-limit

Passwords must be hashed.

JWT secret must come from .env.

Protect all private routes.

---

# VALIDATION

Use express-validator.

Validate:

* emails
* passwords
* MongoDB IDs
* book data
* borrowing requests

Return meaningful validation errors.

Example:

{
"success": false,
"message": "Validation failed",
"errors": []
}

---

# RESPONSE FORMAT

Success:

{
"success": true,
"message": "Operation successful",
"data": {}
}

Error:

{
"success": false,
"message": "Human readable error"
}

---

# CODE QUALITY REQUIREMENTS

* Clean architecture
* Controllers should remain thin
* Business logic should be inside services
* Reusable middleware
* Async/await
* Consistent naming conventions
* Proper error handling
* Environment-based configuration

---

# POSTMAN COLLECTION

Generate:

postman/Library-Management-System.postman_collection.json

Include all endpoints.

Use a token variable for authentication.

---

# README REQUIREMENTS

Include:

* Project overview
* Setup instructions
* Environment variables
* How to run seed.js
* How to start server
* API endpoint documentation
* Role matrix
* Postman collection usage

---

# IMPORTANT

At this stage:

* Generate code only.
* Do not run code.
* Do not seed database.
* Do not test endpoints.
* Do not create screenshots.

Wait for MongoDB URI to be added before any execution-related tasks.
