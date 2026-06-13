# E-Commerce Web Application

A full-stack e-commerce web application built with React.js and Node.js.

## Tech Stack

### Frontend
- React.js
- React Router DOM
- Axios
- Context API
- CSS (No frameworks)

### Backend
- Node.js
- Express.js
- JWT Authentication
- bcryptjs
- MySQL Database

## Features

### User Features
- User Registration & Login
- Browse Products
- Search & Filter Products
- Shopping Cart
- Place Orders
- Order History
- Profile Management

### Admin Features
- Dashboard
- Product Management (CRUD)
- Category Management
- Order Management
- User Management

## Project Structure

E-Commerce/
├── backend/
│ ├── config/
│ ├── controllers/
│ ├── middleware/
│ ├── routes/
│ ├── server.js
│ └── package.json
├── frontend/
│ ├── src/
│ │ ├── components/
│ │ ├── context/
│ │ ├── pages/
│ │ ├── services/
│ │ └── App.js
│ └── package.json
└── README.md

text

## Installation

### Prerequisites
- Node.js (v14 or higher)
- MySQL (v8 or higher)
- npm

### Database Setup
1. Create MySQL database named 'shop'
2. Run the SQL schema from database/schema.sql

### Backend Setup
```bash
cd backend
npm install
# Create .env file with your configuration
npm start
Frontend Setup
bash
cd frontend
npm install
npm start
Environment Variables
Create .env file in backend directory:

text
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=shop
JWT_SECRET=your_jwt_secret
JWT_EXPIRE=30d
Default Admin Credentials
Email: admin@shop.com

Password: admin123

API Endpoints
Authentication
POST /api/auth/register

POST /api/auth/login

GET /api/auth/profile

Products
GET /api/products

GET /api/products/:id

POST /api/products

PUT /api/products/:id

DELETE /api/products/:id

Categories
GET /api/categories

POST /api/categories

PUT /api/categories/:id

DELETE /api/categories/:id

Cart
GET /api/cart

POST /api/cart/add

PUT /api/cart/update

DELETE /api/cart/:id

Orders
POST /api/orders

GET /api/orders

GET /api/orders/myorders

GET /api/orders/:id

PUT /api/orders/:id/status

License
MIT
