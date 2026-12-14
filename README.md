# ShopZone – Flipkart-style MERN Marketplace

A college-project marketplace built with React + Vite, Express, MongoDB and JWT authentication. The interface uses an original ShopZone identity with a familiar blue-and-yellow e-commerce layout.

## Requirements
- Node.js 18 or newer
- MongoDB Atlas or local MongoDB

## 1. Backend setup
```bash
cd backend
npm install
```
Copy `backend/.env.example` to `backend/.env` and fill in your MongoDB URI and a private JWT secret. Keep `.env` private; never upload it to GitHub or share it publicly.

```bash
npm run seed:admin
npm run seed:demo
npm run dev
```
Backend health check: `http://localhost:5000/api/health`

Default admin email is `admin@shopzone.local`; set your own password in `.env` before running `npm run seed:admin`.

Demo seller created by `seed:demo`:
- Email: `demo.seller@shopzone.local`
- Password: `ShopZoneDemo123`

## 2. Frontend setup
Open a second terminal:
```bash
cd frontend
npm install
```
Copy `frontend/.env.example` to `frontend/.env` if needed. For local use the default API URL works without a file.
```bash
npm run dev
```
Open the Vite URL shown in the terminal (usually `http://localhost:5173`).

## Features
- Customer registration, login and logout with JWT
- Seller registration and admin seller approval
- Product search, category filtering and sorting
- Product catalog, cart quantity controls and COD checkout
- Customer order history and seller order status updates
- Admin overview, seller approvals and product moderation
- Responsive ShopZone e-commerce interface

## Important
- New seller accounts require admin approval before listing products.
- Only admin-approved products with available stock are shown in the customer catalog.
- Payments are demo Cash on Delivery; no real payment gateway is connected.
- This is a college/demo project, not a production Flipkart clone.
