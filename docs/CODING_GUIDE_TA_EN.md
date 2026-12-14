# ShopZone Coding Guide — Tamil + English

## 1. MERN meaning
- **M — MongoDB:** NoSQL database. ShopZone stores users, products and orders as documents.
- **E — Express.js:** Node.js web framework. It defines API routes such as `/api/products`.
- **R — React.js:** Frontend library. It renders pages and reusable components.
- **N — Node.js:** JavaScript runtime that runs the backend server.

## 2. Request flow (முக்கியமான flow)
1. Customer React website-ல் product search செய்கிறார்.
2. `Home.jsx` calls `GET /api/products?q=...`.
3. `api.js` Axios request-ஐ backend-க்கு அனுப்புகிறது.
4. Express route `productRoutes.js` request-ஐ `listProducts` controller-க்கு அனுப்புகிறது.
5. Controller Mongoose மூலம் MongoDB `products` collection-ல் search செய்கிறது.
6. JSON response React-க்கு வருகிறது; React product cards render செய்கிறது.

## 3. Important files
- `frontend/src/main.jsx` — React application entry point.
- `frontend/src/App.jsx` — routes and page layout.
- `frontend/src/context/AppContext.jsx` — login state, cart state, language state.
- `frontend/src/services/api.js` — Axios API client and JWT header.
- `frontend/src/pages/Home.jsx` — product search and listing UI.
- `frontend/src/pages/Cart.jsx` — cart and COD checkout.
- `backend/src/server.js` — Express server, middleware and API routes.
- `backend/src/config/db.js` — MongoDB connection.
- `backend/src/models/*.js` — Mongoose schemas.
- `backend/src/middleware/auth.js` — JWT authentication and role authorization.
- `backend/src/controllers/*.js` — business logic.

## 4. React concepts used
- **Component:** Reusable UI function, e.g. `ProductCard`.
- **JSX:** HTML-like syntax inside JavaScript.
- **Props:** Data passed from parent to child, e.g. `<ProductCard product={p}/>` .
- **useState:** Stores changing UI data, e.g. search text.
- **useEffect:** Runs side effects, e.g. fetch products when page loads.
- **Context API:** Shares user/cart/language state across components.
- **React Router:** Navigates between pages without full page reload.

Example:
```jsx
const [search, setSearch] = useState("");
<input value={search} onChange={e => setSearch(e.target.value)} />
```
`useState` creates state. `setSearch` updates it. React re-renders the UI.

## 5. Node + Express concepts
- **Server:** Listens for HTTP requests.
- **Route:** Maps HTTP method + URL to a controller.
- **Controller:** Executes business logic.
- **Middleware:** Runs between request and response (JWT checks, role checks).
- **REST API:** Uses HTTP methods: GET, POST, PATCH, DELETE.
- **JSON:** Data format exchanged between frontend and backend.

Example:
```js
router.get("/", listProducts);
```
GET `/api/products` calls `listProducts`.

## 6. MongoDB + Mongoose
MongoDB is the database. A **collection** is like a table; a **document** is like a row, but fields can vary. Mongoose is an ODM that defines schemas and gives Node.js a convenient model API.

ShopZone collections:
- `users`: name, email, hashed password, role, seller approval status.
- `products`: seller reference, name, price, stock, moderation status.
- `orders`: customer, items, seller references, total, address, status.
- `categories`: category name and slug.
- `reviews`: product, customer, rating and comment.

## 7. Authentication and authorization
- Registration stores a bcrypt-hashed password; plain password is not saved.
- Login compares the entered password with the stored hash.
- Backend signs a JWT token.
- Frontend stores the token in localStorage and sends `Authorization: Bearer TOKEN`.
- `protect` verifies token; `allow("admin")` checks the role.
- Authentication = who are you? Authorization = what are you allowed to do?

For production, prefer secure, httpOnly cookies and add refresh-token rotation, CSRF protections where applicable, rate limiting and security review.

## 8. API endpoint list
| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/api/auth/register` | Public | Customer/seller signup |
| POST | `/api/auth/login` | Public | Login |
| GET | `/api/auth/me` | Logged in | Current user |
| GET | `/api/products` | Public | Search/list approved products |
| GET | `/api/products/:id` | Public | Product details |
| GET/POST | `/api/seller/products` | Seller | List/create products |
| PATCH/DELETE | `/api/seller/products/:id` | Seller | Edit/deactivate own product |
| GET | `/api/seller/orders` | Seller | Orders containing seller products |
| PATCH | `/api/seller/orders/:id/status` | Seller | Update order status |
| POST | `/api/orders` | Customer | Place COD order |
| GET | `/api/orders/mine` | Customer | Customer order history |
| GET | `/api/admin/overview` | Admin | Dashboard totals |
| GET/PATCH | `/api/admin/sellers` | Admin | List/approve sellers (PATCH uses `/:id/status`) |
| GET/PATCH | `/api/admin/products` | Admin | Moderate products (PATCH uses `/:id/status`) |
| GET | `/api/admin/orders` | Admin | All orders |

## 9. Database connection error
If you see `MONGODB_URI ... got undefined`:
1. Create `backend/.env` (not only `.env.example`).
2. Add `MONGODB_URI=your_connection_string`.
3. Ensure `import "dotenv/config";` is at the top of `src/server.js`.
4. Restart backend.
Never paste a real database password into public chat or GitHub.

## 10. Interview project explanation (60 seconds)
"My project is ShopZone, a multi-vendor e-commerce marketplace built using the MERN stack. React and Vite power the responsive frontend. Node.js and Express provide REST APIs. MongoDB with Mongoose stores users, sellers, products and orders. I implemented JWT-based login, role-based access for customers, sellers and admins, seller approval, product moderation, cart and Cash-on-Delivery order placement. The interface supports English and Tamil. The current version is an educational MVP; payment gateway and shipping integrations are planned future enhancements."
