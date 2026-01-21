# Bloomify Backend - Flower Bouquet E-commerce API

A complete REST API backend for Bloomify, a flower bouquet web application built with Node.js, Express, and MongoDB.

## Features

✅ User Authentication (JWT-based)
✅ Product Management (CRUD operations)
✅ Order Management (Place & Track Orders)
✅ Admin Dashboard Capabilities
✅ Password Hashing with bcryptjs
✅ MongoDB Atlas Integration
✅ CORS Enabled
✅ Comprehensive Error Handling

## Technologies Used

- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **JWT** - JSON Web Tokens for authentication
- **bcryptjs** - Password hashing
- **cors** - Cross-Origin Resource Sharing
- **dotenv** - Environment variable management

## Project Structure

```
bloomify-backend/
├── server.js              # Express server setup
├── package.json           # Project dependencies
├── .env                   # Environment variables
├── .gitignore            # Git ignore file
├── config/
│   └── db.js             # MongoDB connection
├── models/
│   ├── User.js           # User schema
│   ├── Product.js        # Product schema
│   └── Order.js          # Order schema
├── controllers/
│   ├── userController.js    # User business logic
│   ├── productController.js # Product business logic
│   └── orderController.js   # Order business logic
├── routes/
│   ├── userRoutes.js     # User endpoints
│   ├── productRoutes.js  # Product endpoints
│   └── orderRoutes.js    # Order endpoints
└── middleware/
    └── authMiddleware.js # JWT authentication & authorization
```

## Installation

1. **Clone the repository**
   ```bash
   cd bloomify-backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Setup environment variables**
   - Edit `.env` file with your credentials:
   ```
   MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/bloomify
   JWT_SECRET=your_secret_key_here
   PORT=5000
   NODE_ENV=development
   ```

4. **Create MongoDB Atlas account**
   - Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
   - Create a free cluster
   - Get your connection string and add to `.env`

5. **Start the server**
   ```bash
   # Development with auto-reload
   npm run dev

   # Production
   npm start
   ```

   Server runs on `http://localhost:5000`

## API Endpoints

### User Routes (`/api/users`)

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/register` | Public | Register new user |
| POST | `/login` | Public | Login user |
| GET | `/profile` | Private | Get user profile |

### Product Routes (`/api/products`)

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/` | Public | Get all products |
| GET | `/:id` | Public | Get single product |
| POST | `/` | Admin | Add new product |
| PUT | `/:id` | Admin | Update product |
| DELETE | `/:id` | Admin | Delete product |

### Order Routes (`/api/orders`)

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/` | Private | Place new order |
| GET | `/` | Private | Get user's orders (or all if admin) |
| GET | `/:id` | Private | Get single order |
| PUT | `/:id` | Admin | Update order status |

## Data Models

### User Model
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  isAdmin: Boolean,
  createdAt: Date
}
```

### Product Model
```javascript
{
  name: String,
  price: Number,
  category: String (Rose, Sunflower, Tulip, Lily, Orchid, Mixed, Seasonal),
  description: String,
  image: String (URL),
  createdAt: Date
}
```

### Order Model
```javascript
{
  user: ObjectId (User reference),
  products: [
    {
      product: ObjectId (Product reference),
      quantity: Number
    }
  ],
  totalPrice: Number,
  status: String (pending, confirmed, shipped, delivered, cancelled),
  createdAt: Date,
  updatedAt: Date
}
```

## Authentication

All private routes require a JWT token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

Token is returned after successful login/registration and expires in 30 days.

## Postman Testing Guide

### 1. Import Collection
- Open Postman
- Create a new collection called "Bloomify"
- Add the following requests

### 2. Register User
```
POST http://localhost:5000/api/users/register

Body (JSON):
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}

Response:
{
  "success": true,
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "isAdmin": false
  }
}
```

### 3. Login User
```
POST http://localhost:5000/api/users/login

Body (JSON):
{
  "email": "john@example.com",
  "password": "password123"
}

Response: Same as register (with token)
```

### 4. Get All Products
```
GET http://localhost:5000/api/products

Response:
{
  "success": true,
  "count": 5,
  "data": [
    {
      "_id": "...",
      "name": "Red Roses Bouquet",
      "price": 49.99,
      "category": "Rose",
      "description": "Beautiful red roses...",
      "image": "url",
      "createdAt": "..."
    }
  ]
}
```

### 5. Add Product (Admin Only)
```
POST http://localhost:5000/api/products

Headers:
Authorization: Bearer <admin_token>

Body (JSON):
{
  "name": "Sunflower Delight",
  "price": 39.99,
  "category": "Sunflower",
  "description": "Bright and cheerful sunflowers",
  "image": "https://example.com/sunflower.jpg"
}

Response:
{
  "success": true,
  "message": "Product added successfully",
  "data": { ... }
}
```

### 6. Place Order
```
POST http://localhost:5000/api/orders

Headers:
Authorization: Bearer <user_token>

Body (JSON):
{
  "products": [
    {
      "product": "<product_id>",
      "quantity": 2
    },
    {
      "product": "<product_id>",
      "quantity": 1
    }
  ]
}

Response:
{
  "success": true,
  "message": "Order placed successfully",
  "data": {
    "_id": "...",
    "user": { ... },
    "products": [ ... ],
    "totalPrice": 129.97,
    "status": "pending",
    "createdAt": "..."
  }
}
```

### 7. Get User Orders
```
GET http://localhost:5000/api/orders

Headers:
Authorization: Bearer <user_token>

Response:
{
  "success": true,
  "count": 2,
  "data": [ ... ]
}
```

### 8. Get All Orders (Admin)
```
GET http://localhost:5000/api/orders

Headers:
Authorization: Bearer <admin_token>

Response: Shows all orders in system
```

### 9. Update Order Status (Admin Only)
```
PUT http://localhost:5000/api/orders/<order_id>

Headers:
Authorization: Bearer <admin_token>

Body (JSON):
{
  "status": "shipped"
}

Response:
{
  "success": true,
  "message": "Order status updated successfully",
  "data": { ... }
}
```

## Quick Postman Setup

1. **Create Environment Variable**
   - In Postman, create new environment called "Bloomify"
   - Add variables:
     - `baseUrl`: `http://localhost:5000`
     - `token`: (will be filled after login)
     - `adminToken`: (will be filled after admin login)

2. **Use Variables in Requests**
   - Replace `http://localhost:5000` with `{{baseUrl}}`
   - In Authorization header: `Bearer {{token}}` or `Bearer {{adminToken}}`

3. **Auto-save Tokens**
   - After login, in Tests tab add:
   ```javascript
   var jsonData = pm.response.json();
   pm.environment.set("token", jsonData.token);
   ```

## Creating Admin User

1. Register a normal user
2. Manually update in MongoDB:
   ```javascript
   db.users.updateOne(
     { email: "admin@example.com" },
     { $set: { isAdmin: true } }
   )
   ```

Or use MongoDB Compass GUI to change `isAdmin` to `true`

## Error Handling

All responses follow a consistent format:

**Success Response:**
```json
{
  "success": true,
  "message": "...",
  "data": {}
}
```

**Error Response:**
```json
{
  "message": "Error description"
}
```

## Security Features

✅ Password hashing with bcryptjs (salt rounds: 10)
✅ JWT token-based authentication
✅ Admin role-based access control
✅ Email validation
✅ Input validation
✅ CORS protection
✅ Environment variable protection

## Troubleshooting

### MongoDB Connection Failed
- Check `MONGO_URI` in `.env`
- Ensure IP address is whitelisted in MongoDB Atlas
- Verify username and password

### JWT Token Invalid
- Token may have expired (expires in 30 days)
- Re-login to get new token
- Check `JWT_SECRET` matches in `.env`

### Port Already in Use
- Change `PORT` in `.env` to different port (e.g., 5001)
- Or kill process using port 5000

## Next Steps

- Connect frontend application
- Add payment integration (Stripe/PayPal)
- Implement email notifications
- Add product reviews and ratings
- Implement wishlist feature
- Add inventory management
- Setup CI/CD pipeline

## License

MIT

## Support

For issues or questions, please contact: support@bloomify.com

---

**Ready for production!** 🌸
