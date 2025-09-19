# CRM Backend System (FSDMEA-03)

This is a backend implementation for a simple Customer Relationship Management (CRM) system.

## Features
- Express.js server with MongoDB (Mongoose)
- User authentication (JWT, password hashing)
- Customer management (CRUD APIs)
- Case management (CRUD APIs)
- Error handling middleware
- Project structured for scalability

## Project Structure
```
crm-backend/
 ├── app/
 │   ├── controllers/
 │   ├── models/
 │   ├── routes/
 │   ├── middleware/
 │   └── services/
 ├── config/
 ├── tests/
 ├── docs/
 ├── .env.example
 ├── package.json
 └── server.js
```

## Setup
```bash
npm install
cp .env.example .env   # update MongoDB URI and JWT_SECRET
npm run dev
```

## Endpoints
- **Auth**: POST /api/auth/register, POST /api/auth/login
- **Customers**: GET /api/customers, POST /api/customers, PATCH /api/customers/:id, DELETE /api/customers/:id
- **Cases**: GET /api/cases, POST /api/cases, PATCH /api/cases/:id, DELETE /api/cases/:id
