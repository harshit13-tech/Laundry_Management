const express = require("express");
const { v4: uuidv4 } = require("uuid");
const cors = require("cors");
const path = require("path");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// ─── In-memory store ───────────────────────────────────────────────────────
const orders = [];

// ─── Garment price list ────────────────────────────────────────────────────
const PRICES = {
  Shirt: 50,
  Pants: 80,
  Saree: 150,
  Jacket: 200,
  Dress: 120,
  Kurta: 70,
  Bedsheet: 100,
  Blanket: 250,
};

// ─── Helpers ───────────────────────────────────────────────────────────────
function calcBill(garments) {
  return garments.reduce((sum, g) => {
    const price = PRICES[g.name] || 0;
    return sum + price * g.quantity;
  }, 0);
}

function estimatedDelivery() {
  const d = new Date();
  d.setDate(d.getDate() + 3);
  return d.toISOString().split("T")[0];
}

// ─── Routes ────────────────────────────────────────────────────────────────

// GET /prices  – expose price list to UI
app.get("/prices", (req, res) => res.json(PRICES));

// POST /orders  – create order
app.post("/orders", (req, res) => {
  const { customerName, phone, garments } = req.body;

  if (!customerName || !phone || !garments || !garments.length) {
    return res.status(400).json({ error: "customerName, phone and garments are required" });
  }

  const totalBill = calcBill(garments);
  const order = {
    id: uuidv4().slice(0, 8).toUpperCase(),
    customerName,
    phone,
    garments,
    totalBill,
    status: "RECEIVED",
    estimatedDelivery: estimatedDelivery(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  orders.push(order);
  res.status(201).json(order);
});

// GET /orders  – list all, with optional filters
app.get("/orders", (req, res) => {
  const { status, search } = req.query;
  let result = [...orders];

  if (status) result = result.filter((o) => o.status === status.toUpperCase());
  if (search) {
    const q = search.toLowerCase();
    result = result.filter(
      (o) =>
        o.customerName.toLowerCase().includes(q) ||
        o.phone.includes(q)
    );
  }

  res.json(result);
});

// GET /orders/:id  – single order
app.get("/orders/:id", (req, res) => {
  const order = orders.find((o) => o.id === req.params.id.toUpperCase());
  if (!order) return res.status(404).json({ error: "Order not found" });
  res.json(order);
});

// PATCH /orders/:id/status  – update status
app.patch("/orders/:id/status", (req, res) => {
  const VALID = ["RECEIVED", "PROCESSING", "READY", "DELIVERED"];
  const { status } = req.body;

  if (!VALID.includes(status)) {
    return res.status(400).json({ error: `status must be one of: ${VALID.join(", ")}` });
  }

  const order = orders.find((o) => o.id === req.params.id.toUpperCase());
  if (!order) return res.status(404).json({ error: "Order not found" });

  order.status = status;
  order.updatedAt = new Date().toISOString();
  res.json(order);
});

// GET /dashboard  – summary stats
app.get("/dashboard", (req, res) => {
  const totalOrders = orders.length;
  const totalRevenue = orders.reduce((sum, o) => sum + o.totalBill, 0);
  const ordersPerStatus = { RECEIVED: 0, PROCESSING: 0, READY: 0, DELIVERED: 0 };
  orders.forEach((o) => ordersPerStatus[o.status]++);

  res.json({ totalOrders, totalRevenue, ordersPerStatus });
});

// ─── Start ─────────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🧺 Laundry server running on port ${PORT}`));
