# MERN FSD – Exercise 01: User Management

Backend REST API for User CRUD using Node.js, Express, Mongoose and MongoDB.

## Requirements
- Node.js LTS and npm
- MongoDB local instance or MongoDB Atlas
- Postman
- MongoDB Compass (recommended)

## Setup
1. Open this folder in VS Code.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy `.env.example` to `.env` and set your MongoDB connection string:
   ```env
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/mern_user_management
   ```
4. Start the API:
   ```bash
   npm start
   ```
   Development mode: `npm run dev`.

## Endpoints

| Method | Route | Purpose |
|---|---|---|
| GET | `/health` | Health check |
| POST | `/api/users` | Create user |
| GET | `/api/users` | Get all users |
| GET | `/api/users/:id` | Get one user |
| PATCH | `/api/users/:id` | Update supplied fields |
| DELETE | `/api/users/:id` | Delete user |

## Create user request
`POST /api/users` with `Content-Type: application/json`:

```json
{
  "name": "Arun Kumar",
  "email": "arun@example.com",
  "password": "Secure@123",
  "age": 24
}
```

`role` is optional and defaults to `USER`. Allowed values are `USER` and `ADMIN`.

## Validation
- Name is required and trimmed.
- Email must be valid, unique and is stored lowercase.
- Password must be at least 8 characters and include uppercase, lowercase and a special character. It is stored as a bcrypt hash.
- Age must be 18 or above.
- Password is excluded from API responses.

## Error status codes
- `400`: validation failure, malformed ID, or empty PATCH body
- `404`: user or route not found
- `409`: duplicate email
- `500`: unexpected server error

## MongoDB Compass verification
Connect Compass using the same `MONGO_URI`. Select the `users` collection. Confirm password values are bcrypt hashes and the `email` index is unique. The schema enables `createdAt` and `updatedAt` timestamps.

## Project structure
```text
01-MERN-USER-MANAGEMENT-EXERCISE/
├── config/db.js
├── controller/userController.js
├── middleware/errorMiddleware.js
├── model/userSchema.js
├── routes/userRoute.js
├── service/userServices.js
├── .env.example
├── .gitignore
├── index.js
└── package.json
```

Export the included Postman collection from Postman if you want to submit your own run history; the collection JSON is provided in `postman/`.
