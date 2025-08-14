# Product Management App (React + Node + MySQL)

A minimal full‑stack CRUD app for managing products.

## Tech
- **Frontend**: React (Vite), Axios, Tailwind CSS
- **Backend**: Node.js, Express.js, MySQL (mysql2)
- **Database**: MySQL

---

## Quick Start

### 1) MySQL
Create a database and table:

```sql
-- run this in MySQL
CREATE DATABASE IF NOT EXISTS product_app CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE product_app;

CREATE TABLE IF NOT EXISTS products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

### 2) Backend
```bash
cd backend
cp .env.example .env   # update DB credentials
npm install
npm run dev            # or: npm start
```
- The API will run at `http://localhost:4000` by default.

### 3) Frontend
```bash
cd frontend
cp .env.example .env   # optionally set VITE_API_BASE_URL (defaults to http://localhost:4000)
npm install
npm run dev
```
- Open the URL printed by Vite (usually `http://localhost:5173`).

---

## API Overview
- `GET    /api/products` — list (supports `search`, `sort`, `order`, `page`, `limit`)
- `GET    /api/products/:id` — get one
- `POST   /api/products` — create (`{ name, description }`)
- `PUT    /api/products/:id` — update (`{ name, description }`)
- `DELETE /api/products/:id` — delete

All responses are JSON with appropriate HTTP status codes and error messages.

---

## Notes
- CORS is enabled on the backend for local development.
- Configure the frontend's API base URL with `VITE_API_BASE_URL` if your backend runs on a different host/port.