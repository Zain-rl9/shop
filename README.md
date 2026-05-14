# Shop Management System

Full-stack product management app — React + Node/Express + MySQL.

## Folder Structure
```
shop-mysql/
├── client/   # React frontend
└── server/   # Node/Express API
```

## Prerequisites
- Node.js 18+
- MySQL 8+

## 1. Database Setup
Open MySQL and run:
```sql
SOURCE server/sql/schema.sql;
```
Or paste the contents of `server/sql/schema.sql` into your MySQL client.

## 2. Backend Setup
```bash
cd server
cp .env.example .env       # then edit DB credentials
npm install
npm run dev                # http://localhost:5000
```

## 3. Frontend Setup
```bash
cd client
npm install
npm start                  # http://localhost:3000
```
The client proxies `/api` calls to `http://localhost:5000` automatically.

## API Routes
| Method | Route                  | Description                   |
|--------|------------------------|-------------------------------|
| GET    | `/api/products`        | List all (supports `?search=`)|
| GET    | `/api/products/:id`    | Get one                       |
| POST   | `/api/products`        | Create (product_name, description, price, quantity, image_url) |
| PUT    | `/api/products/:id`    | Update                        |
| DELETE | `/api/products/:id`    | Delete                        |

## Features
- Full CRUD with form validation
- Product image support (image_url) — shown on Home (text left / image right) and Products list
- Search by name/description
- Responsive header with hamburger menu
- Clean, professional UI

## Run Commands
- Backend dev: `cd server && npm run dev`
- Backend prod: `cd server && npm start`
- Frontend: `cd client && npm start`
- Frontend build: `cd client && npm run build`
# shop
# shop
