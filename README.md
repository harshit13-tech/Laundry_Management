# 🧺 CleanTrack – Mini Laundry Order Management System

A lightweight system for a dry cleaning store to create orders, track status, calculate billing, and view dashboard data.

---

## 🚀 Setup Instructions

### Prerequisites
- Node.js v16+ installed

### Run Locally

```bash
# 1. Install dependencies
npm install

# 2. Start the server
npm start

# 3. Open browser at
http://localhost:3000
```

The app serves both the API and the frontend from port 3000.

---

## ✅ Features Implemented

| Feature | Status |
|---|---|
| Create Order (name, phone, garments, qty) | ✅ |
| Auto-calculate total bill | ✅ |
| Generate unique Order ID | ✅ |
| Order statuses: RECEIVED → PROCESSING → READY → DELIVERED | ✅ |
| Update order status | ✅ |
| List all orders | ✅ |
| Filter by status | ✅ |
| Search by customer name / phone | ✅ |
| Dashboard: total orders, revenue, orders per status | ✅ |
| Estimated delivery date (+3 days) | ✅ (Bonus) |
| Simple frontend UI | ✅ (Bonus) |
| Price list endpoint | ✅ |

---

## 🤖 AI Usage Report

### Tools Used
- **Claude (Anthropic)** — primary scaffolding and code generation

### Prompts Used
1. *"Build a Node.js Express server with in-memory storage for a laundry order management system. Include: POST /orders, GET /orders (with filters), PATCH /orders/:id/status, GET /dashboard"*
2. *"Add a clean single-file HTML frontend with vanilla JS that talks to this API. Include dashboard stats, order creation form, and orders list with status update."*
3. *"Add garment price list, bill calculation, unique order ID generation, and estimated delivery date."*

### Where AI Helped
- Scaffolded the entire Express server structure in one go
- Generated the frontend HTML/CSS/JS with working fetch calls
- Set up filter query params and in-memory filtering logic
- Handled CORS and static file serving

### Where I Had to Fix / Improve AI Code
- Corrected the `package.json` start script
- Ensured the frontend API base URL matched same-origin serving
- Adjusted the bill preview to update dynamically on garment change

---

## ⚖️ Tradeoffs

### What Was Skipped
- **Database** — using in-memory storage (data resets on server restart). Would use MongoDB or SQLite with more time.
- **Authentication** — no login/auth implemented.
- **Input validation** — minimal; production would need more robust checks.
- **Tests** — no unit/integration tests.

### What I'd Improve With More Time
- Persist data with MongoDB or SQLite
- Add JWT-based authentication
- Add search by garment type
- Add SMS notifications on status change
- Better error handling and loading states on the frontend
- Deploy with a proper CI/CD pipeline

---

## 📡 API Reference

| Method | Endpoint | Description |
|---|---|---|
| GET | `/prices` | Get garment price list |
| POST | `/orders` | Create a new order |
| GET | `/orders` | List orders (optional: `?status=READY&search=ravi`) |
| GET | `/orders/:id` | Get single order |
| PATCH | `/orders/:id/status` | Update order status |
| GET | `/dashboard` | Get summary stats |

### Example: Create Order

```bash
curl -X POST http://localhost:3000/orders \
  -H "Content-Type: application/json" \
  -d '{
    "customerName": "Ravi Kumar",
    "phone": "9876543210",
    "garments": [
      { "name": "Shirt", "quantity": 3 },
      { "name": "Pants", "quantity": 2 }
    ]
  }'
```

### Example: Update Status

```bash
curl -X PATCH http://localhost:3000/orders/ABC12345/status \
  -H "Content-Type: application/json" \
  -d '{ "status": "READY" }'
```

---

## 🌐 Deployment (Render)

1. Push this folder to a **public GitHub repo**
2. Go to [render.com](https://render.com) → New → Web Service
3. Connect your GitHub repo
4. Set:
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Environment**: Node
5. Click **Deploy** — your live URL will appear in ~2 minutes
