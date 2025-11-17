# MosesBlog Backend API

A comprehensive Node.js backend API for a blog platform with user authentication, post management, and commenting system.

## 🚀 Features

- **User Management**: Registration, login, profile management
- **Authentication**: JWT-based authentication with role-based access control
- **Blog Posts**: Create, read, update, delete blog posts
- **Comments**: Comment system for blog posts
- **Email Integration**: Welcome emails and password reset functionality
- **Security**: Password hashing, HTTP-only cookies, CORS protection

## 🛠️ Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JSON Web Tokens (JWT)
- **Password Security**: bcryptjs
- **Email Service**: Nodemailer with Gmail SMTP
- **Environment**: dotenv for configuration

## 📋 Prerequisites

- Node.js (v14 or higher)
- MongoDB database
- Gmail account for email services

## ⚙️ Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd node-backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Configuration**
   Create a `.env` file in the root directory:
   ```env
   PORT=3600
   MONGODB_URI=mongodb://localhost:27017/mosesblog
   SECRET_KEY=your_jwt_secret_key_here
   EMAIL_USER=your_gmail@gmail.com
   EMAIL_PASS=your_gmail_app_password
   NODE_ENV=development
   ```

4. **Start the server**
   ```bash
   # Development mode
   npm run dev
   
   # Production mode
   npm start
   ```

The server will run on `http://localhost:3600` (or your specified PORT).

## 📊 Database Models

### User Model
```javascript
{
  firstName: String (required),
  lastName: String (required),
  email: String (required, unique),
  password: String (required, hashed),
  role: String (enum: ["admin", "user"], default: "user"),
  createdAt: Date,
  updatedAt: Date
}
```

### Post Model
```javascript
{
  heading: String (required),
  snippet: String (required),
  content: String (required),
  author: ObjectId (ref: "user"),
  createdAt: Date,
  updatedAt: Date
}
```

### Comment Model
```javascript
{
  text: String (required),
  author: ObjectId (ref: "user"),
  createdAt: Date,
  updatedAt: Date
}
```

## 🔗 API Endpoints

### Base URL
```
http://localhost:3600/api
```

### 👤 User Endpoints

#### Register User
- **POST** `/user`
- **Body**:
  ```json
  {
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "password": "password123"
  }
  ```
- **Response**: `201 Created`
  ```json
  {
    "message": "Sign up successful"
  }
  ```

#### Login User
- **POST** `/user/login`
- **Body**:
  ```json
  {
    "email": "john@example.com",
    "password": "password123"
  }
  ```
- **Response**: `200 OK`
  ```json
  {
    "message": "Login successful!"
  }
  ```
- **Note**: Sets HTTP-only cookie with JWT token

#### Get All Users
- **GET** `/user/allusers`
- **Response**: `200 OK`
  ```json
  {
    "message": "all user delivered successfully",
    "users": [...]
  }
  ```

#### Update User (Admin Only)
- **PUT** `/user/:id`
- **Headers**: `Cookie: token=<jwt_token>`
- **Body**:
  ```json
  {
    "firstName": "Updated Name",
    "lastName": "Updated Last",
    "email": "updated@example.com",
    "role": "admin"
  }
  ```
- **Response**: `200 OK`

#### Delete User (Admin Only)
- **DELETE** `/user/:id`
- **Headers**: `Cookie: token=<jwt_token>`
- **Response**: `200 OK`

#### Forgot Password
- **POST** `/user/forgot-password`
- **Body**:
  ```json
  {
    "email": "john@example.com"
  }
  ```
- **Response**: `200 OK`
  ```json
  {
    "message": "Reset link sent to your email"
  }
  ```

#### Reset Password
- **POST** `/user/reset-password/:resetToken`
- **Body**:
  ```json
  {
    "password": "newpassword123"
  }
  ```
- **Response**: `200 OK`

### 📝 Post Endpoints

#### Create Post (Authenticated)
- **POST** `/post`
- **Headers**: `Cookie: token=<jwt_token>`
- **Body**:
  ```json
  {
    "heading": "My Blog Post",
    "snippet": "Short description of the post",
    "content": "Full content of the blog post..."
  }
  ```
- **Response**: `201 Created`

#### Get All Posts
- **GET** `/post`
- **Response**: `200 OK`
  ```json
  {
    "message": "all post delivered successfully",
    "posts": [...]
  }
  ```

#### Get Single Post
- **GET** `/post/:id`
- **Response**: `200 OK`
  ```json
  {
    "message": "Post fetched successfully",
    "post": {...}
  }
  ```

#### Delete Post
- **DELETE** `/post/:id`
- **Response**: `200 OK`

### 💬 Comment Endpoints

#### Create Comment (Authenticated)
- **POST** `/comment`
- **Headers**: `Cookie: token=<jwt_token>`
- **Body**:
  ```json
  {
    "text": "This is a comment on the post"
  }
  ```

#### Get All Comments
- **GET** `/comment`

#### Delete Comment
- **DELETE** `/comment/:id`

## 🔐 Authentication & Authorization

### JWT Token
- Tokens are stored in HTTP-only cookies
- Token expires in 1 hour
- Include cookie in requests for protected routes

### Roles
- **user**: Default role, can create posts and comments
- **admin**: Can manage users (update, delete)

### Protected Routes
Routes requiring authentication use the `authorize` middleware:
- Creating posts/comments
- Admin operations (user management)

## 📧 Email Features

### Welcome Email
Automatically sent upon user registration with a welcome message.

### Password Reset
- Generates secure reset token (5-minute expiry)
- Sends styled HTML email with reset link
- Reset link format: `http://localhost:5173/reset-password/{token}`

## 🧪 Testing the API

### Using cURL

**Register a user:**
```bash
curl -X POST http://localhost:3600/api/user \
  -H "Content-Type: application/json" \
  -d '{"firstName":"John","lastName":"Doe","email":"john@example.com","password":"password123"}'
```

**Login:**
```bash
curl -X POST http://localhost:3600/api/user/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"password123"}' \
  -c cookies.txt
```

**Create a post (authenticated):**
```bash
curl -X POST http://localhost:3600/api/post \
  -H "Content-Type: application/json" \
  -b cookies.txt \
  -d '{"heading":"Test Post","snippet":"Test snippet","content":"Test content"}'
```

### Using Postman

1. **Set Base URL**: `http://localhost:3600/api`
2. **For Authentication**: 
   - Login first to get cookie
   - Cookie will be automatically included in subsequent requests
3. **Test all endpoints** using the documentation above

## 🚨 Error Handling

The API returns consistent error responses:

```json
{
  "message": "Error description"
}
```

Common HTTP status codes:
- `200`: Success
- `201`: Created
- `400`: Bad Request
- `401`: Unauthorized (token expired)
- `403`: Forbidden (insufficient permissions)
- `404`: Not Found
- `500`: Internal Server Error

## 🔧 CORS Configuration

The API accepts requests from:
- `http://localhost:5173`
- `http://localhost:5174`

Credentials are enabled for cookie-based authentication.

## 📁 Project Structure

```
node-backend/
├── controllers/
│   ├── userController.js
│   ├── postController.js
│   └── commentController.js
├── models/
│   ├── user.js
│   ├── post.js
│   └── comment.js
├── routes/
│   ├── userRoutes.js
│   ├── postRoutes.js
│   └── commentRoutes.js
├── middlewares/
│   └── authorize.js
├── docs/
├── .env
├── server.js
└── package.json
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📄 License

This project is licensed under the ISC License.

## 📞 Support

For support or questions, please contact the MosesBlog team.