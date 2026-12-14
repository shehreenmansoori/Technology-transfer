# Contact Management System

A secure RESTful API built using **Node.js, Express.js, and MongoDB** that enables multiple users to register, authenticate, and manage their personal contacts.

The application uses **JWT-based authentication** to protect API endpoints and ensure that users can manage their contacts securely.

## Features

### User Authentication
- User registration and login
- Password hashing using bcrypt
- JWT-based authentication
- Retrieve authenticated user details
- Middleware for protecting API routes

### Contact Management
- Create new contacts
- Retrieve all contacts
- Retrieve individual contacts by ID
- Update existing contacts
- Delete contacts
- Protected contact management endpoints

### Security
- Secure password storage using bcrypt
- JWT access token generation and verification
- Authentication middleware
- User-specific contact management

## Tech Stack

| Technology | Purpose |
|---|---|
| Node.js | Backend runtime |
| Express.js | REST API framework |
| MongoDB | NoSQL database |
| Mongoose | MongoDB object modeling |
| JSON Web Token (JWT) | Authentication |
| bcrypt | Password hashing |
| Nodemon | Development server |
| Thunder Client | API testing |

## Project Structure

```text
Contact-Management-System/
│
├── controllers/
│   ├── usercontroller.js
│   └── contactcontroller.js
│
├── models/
│   ├── userModel.js
│   └── contactModel.js
│
├── routes/
│   ├── userroutes.js
│   └── contactroutes.js
│
├── middleware/
│   └── validToken.js
│
├── .env
├── package.json
└── server.js
```

## Getting Started

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone <your-repository-url>
```

### 2. Navigate to the Project Directory

```bash
cd Contact-Management-System
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory and add:

```env
PORT=5001
CONNECTION_STRING=your_mongodb_connection_string
ACCESS_TOKEN_SECRET=your_jwt_secret
```

Replace the placeholder values with your MongoDB connection string and a secure JWT secret.

### 5. Start the Server

```bash
npx nodemon server.js
```

The server will run at:

```text
http://localhost:5001
```

## API Documentation

### User Routes

Base URL: `/api/users`

| Method | Endpoint | Description | Authentication |
|---|---|---|---|
| POST | `/register` | Register a new user | Not Required |
| POST | `/login` | Authenticate a user | Not Required |
| GET | `/current` | Retrieve current user details | Required |

### Contact Routes

Base URL: `/api/contacts`

| Method | Endpoint | Description | Authentication |
|---|---|---|---|
| GET | `/` | Retrieve all contacts | Required |
| GET | `/:id` | Retrieve a contact by ID | Required |
| POST | `/` | Create a new contact | Required |
| PUT | `/:id` | Update a contact | Required |
| DELETE | `/:id` | Delete a contact | Required |

## Authentication Flow

The application uses JSON Web Tokens (JWT) to authenticate users and secure protected routes.

1. Users register using their username, email, and password.
2. Passwords are hashed using bcrypt and stored in MongoDB.
3. Users log in with their registered credentials.
4. The server generates a JWT access token.
5. The token is included in the Authorization header for protected requests.
6. Authentication middleware validates the token.
7. Authenticated users can access their contact management endpoints.

### Example: User Registration

**POST** `/api/users/register`

Request Body:

```json
{
  "username": "user1",
  "email": "user1@gmail.com",
  "password": "user1234"
}
```

### Example: User Login

**POST** `/api/users/login`

Request Body:

```json
{
  "email": "user1@gmail.com",
  "password": "user1234"
}
```

Successful Response:

```json
{
  "accessToken": "<your_jwt_token>"
}
```

### Accessing Protected Routes

Include the generated JWT in the request headers:

```http
Authorization: Bearer <your_access_token>
```

## API Testing

The API can be tested using **Thunder Client** or **Postman**.

For testing protected endpoints:

1. Register a new user.
2. Log in using the registered credentials.
3. Copy the generated access token.
4. Open the Authorization tab in Thunder Client.
5. Select Bearer Token.
6. Paste the access token.
7. Send requests to protected endpoints.

## Future Enhancements

- Contact search and filtering
- Pagination for contact listings
- Contact categorization
- Refresh token implementation
- Automated API testing
- Frontend integration

## Author

**Shehreen Mansoori**
[LinkedIn](https://linkedin.com/in/shehreenmansoori)

---

*Built as part of a Technology Transfer Challenge to gain hands-on experience with Node.js, Express.js, MongoDB, REST APIs, and JWT authentication.*
