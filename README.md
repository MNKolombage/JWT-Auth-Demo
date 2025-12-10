# JWT Authentication Demo

A simple Node.js/Express mini project demonstrating JWT (JSON Web Token) authentication with password hashing using bcrypt.

## Features

- User login with username and password
- Password hashing with bcryptjs
- JWT token generation
- Protected routes with token verification middleware
- Token expiration (1 hour)

## Technologies Used

- **Express.js** - Web framework
- **jsonwebtoken** - JWT generation and verification
- **bcryptjs** - Password hashing

## Installation

1. Install dependencies:

```bash
npm install
```

## Usage

1. Start the server:

```bash
npm start
```

The server will run on `http://localhost:3000`

## API Endpoints

### Login

- **POST** `/login`
- **Body:**

```json
{
  "username": "maleesha",
  "password": "12345"
}
```

- **Response:**

```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### Profile (Protected)

- **GET** `/profile`
- **Headers:**

```
Authorization: <your-jwt-token>
```

- **Response:**

```json
{
  "message": "Welcome!",
  "userId": 1
}
```

## Demo User Credentials

- **Username:** `maleesha`
- **Password:** `12345`

## Testing with cURL

Login:

```bash
curl -X POST http://localhost:3000/login -H "Content-Type: application/json" -d "{\"username\":\"maleesha\",\"password\":\"12345\"}"
```

Access protected route:

```bash
curl -X GET http://localhost:3000/profile -H "Authorization: <your-token-here>"
```

## Notes

- This is a **demo project** for learning purposes only
- The SECRET_KEY is hardcoded (in production, use environment variables)
- User data is stored in memory (in production, use a database)
- Passwords are pre-hashed for demo purposes


