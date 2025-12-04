# T-Shirt Backend API

A Node.js/Express backend API with user authentication and CRUD operations for t-shirt management. Uses an in-memory database for data storage.

## Features

- User registration and login with JWT authentication
- Password hashing with bcrypt
- Protected routes requiring authentication
- Full CRUD operations for t-shirts
- In-memory database (no external database required)

## Project Structure

```
.
├── server.js              # Main server file
├── seed.js                # Database seeding script
├── package.json           # Project dependencies
├── models/
│   ├── User.js           # User model with auth methods
│   └── Tshirt.js         # T-shirt model with CRUD methods
├── routes/
│   ├── auth.js           # Authentication routes
│   └── tshirts.js        # T-shirt CRUD routes
├── middleware/
│   └── auth.js           # JWT authentication middleware
└── utils/
    └── db.js             # In-memory database handler
```

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the server:
```bash
npm start
```

For development with auto-reload (Node.js 18+):
```bash
npm run dev
```

The server will start on `http://localhost:3000`

## Seeding the Database

You can populate the database with 12 sample t-shirts and an admin user in several ways:

### Option 1: Run the seed script standalone
```bash
npm run seed
```

### Option 2: Start the server with seeding
```bash
npm run start:seed
```

This will create:
- An admin user with credentials:
  - Email: `admin@tshirt.com`
  - Password: `admin123`
- 12 sample t-shirts with various styles and colors

## API Endpoints

### Authentication

#### Register a new user
```
POST /api/auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "yourpassword",
  "name": "John Doe"
}
```

Response:
```json
{
  "message": "User registered successfully",
  "user": {
    "id": 1,
    "email": "user@example.com",
    "name": "John Doe",
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
}
```

#### Login
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "yourpassword"
}
```

Response:
```json
{
  "message": "Login successful",
  "user": {
    "id": 1,
    "email": "user@example.com",
    "name": "John Doe",
    "createdAt": "2024-01-01T00:00:00.000Z"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### T-Shirts (Protected Routes)

All t-shirt endpoints require authentication. Include the JWT token in the Authorization header:
```
Authorization: Bearer YOUR_JWT_TOKEN
```

#### Create a t-shirt
```
POST /api/tshirts
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json

{
  "name": "Classic White Tee",
  "description": "A comfortable white cotton t-shirt",
  "price": 19.99,
  "imageUrl": "https://example.com/images/white-tee.jpg"
}
```

Response:
```json
{
  "message": "T-shirt created successfully",
  "tshirt": {
    "id": 1,
    "name": "Classic White Tee",
    "description": "A comfortable white cotton t-shirt",
    "price": 19.99,
    "imageUrl": "https://example.com/images/white-tee.jpg",
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
}
```

#### Get all t-shirts
```
GET /api/tshirts
Authorization: Bearer YOUR_JWT_TOKEN
```

Response:
```json
{
  "count": 2,
  "tshirts": [
    {
      "id": 1,
      "name": "Classic White Tee",
      "description": "A comfortable white cotton t-shirt",
      "price": 19.99,
      "imageUrl": "https://example.com/images/white-tee.jpg",
      "createdAt": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

#### Get a specific t-shirt
```
GET /api/tshirts/:id
Authorization: Bearer YOUR_JWT_TOKEN
```

Response:
```json
{
  "tshirt": {
    "id": 1,
    "name": "Classic White Tee",
    "description": "A comfortable white cotton t-shirt",
    "price": 19.99,
    "imageUrl": "https://example.com/images/white-tee.jpg",
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
}
```

#### Update a t-shirt
```
PUT /api/tshirts/:id
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json

{
  "name": "Updated White Tee",
  "price": 24.99
}
```

Response:
```json
{
  "message": "T-shirt updated successfully",
  "tshirt": {
    "id": 1,
    "name": "Updated White Tee",
    "description": "A comfortable white cotton t-shirt",
    "price": 24.99,
    "imageUrl": "https://example.com/images/white-tee.jpg",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T01:00:00.000Z"
  }
}
```

#### Delete a t-shirt
```
DELETE /api/tshirts/:id
Authorization: Bearer YOUR_JWT_TOKEN
```

Response:
```json
{
  "message": "T-shirt deleted successfully"
}
```

## Testing with curl

1. Register a user:
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123","name":"Test User"}'
```

2. Login:
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

3. Create a t-shirt (replace TOKEN with your actual token):
```bash
curl -X POST http://localhost:3000/api/tshirts \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TOKEN" \
  -d '{"name":"Cool Tee","description":"A very cool t-shirt","price":29.99,"imageUrl":"https://example.com/tee.jpg"}'
```

4. Get all t-shirts:
```bash
curl -X GET http://localhost:3000/api/tshirts \
  -H "Authorization: Bearer TOKEN"
```

## Error Responses

The API returns appropriate HTTP status codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `404` - Not Found
- `409` - Conflict (e.g., user already exists)
- `500` - Internal Server Error

## Notes

- All data is stored in memory and will be lost when the server restarts
- JWT tokens expire after 24 hours
- Change the `JWT_SECRET` in `models/User.js` for production use
- Passwords are hashed using bcrypt before storage
