# Learning Platform API

A **RESTful API** for a learning platform built with **Node.js, Express, TypeScript, MongoDB**, and **JWT authentication
**.  
Users can **register, login, and manage courses**. Admins have full access to create, update, and delete courses. The
API also supports **public course listing**.

---

## Features

- **User Authentication**
    - Signup & Login
    - JWT-based authentication
    - User roles: `student` (default) and `admin`

- **Course Management (CRUD)**
    - Create, read, update, delete courses
    - Only admins or course instructors can create/update/delete
    - Public endpoints to list courses and view details

- **Data Validation**
    - Request validation using `express-validator`
    - Ensures required fields and correct data types

- **Response Transformer**
    - Standardized API response format:
      ```json
      { "data": { ... } }
      ```

- **Database**
    - MongoDB with Mongoose
    - Courses and Users models
    - Populated instructor and student info

---

## Technologies Used

- Node.js
- Express.js
- TypeScript
- MongoDB & Mongoose
- JWT for authentication
- bcrypt for password hashing
- express-validator for request validation
- connect-mongo for session storage
- dotenv for environment variables

---

## Installation

1. **Clone the repository**

```bash
git clone <your-repo-url>
cd learning-platform-api

    Install dependencies

npm install

    Setup environment variables

Create a .env file in the root directory:

PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/learning_platform
JWT_SECRET=your_jwt_secret

    Run the server

npm run dev

Server should start at http://localhost:3000.