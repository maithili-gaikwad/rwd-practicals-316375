const express = require("express");
const path = require("path");
const crypto = require("crypto");
const { DatabaseSync } = require("node:sqlite");

const app = express();
app.use(express.json());
app.use(express.static(__dirname));

const db = new DatabaseSync(":memory:");
db.exec(`
  CREATE TABLE orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    customer TEXT NOT NULL,
    item TEXT NOT NULL,
    amount REAL NOT NULL,
    status TEXT NOT NULL
  );
  INSERT INTO orders (customer, item, amount, status) VALUES
    ('Aarav', 'REST API Handbook', 650, 'CONFIRMED'),
    ('Sneha', 'Node.js Lab Manual', 420, 'SHIPPED');
`);

const API_KEYS = new Set(["rwd-demo-key-123"]);
const rateBuckets = new Map();
const RATE_LIMIT = 30;
const WINDOW_MS = 60000;

function apiGateway(req, res, next) {
  const trace = [];
  const traceId = crypto.randomUUID().slice(0, 8);
  trace.push({ layer: "Client", event: `${req.method} ${req.originalUrl}` });

  const key = req.headers["x-api-key"] || req.query.apiKey || "";
  if (!API_KEYS.has(key)) {
    return res.status(401).json({
      traceId,
      layer: "API Gateway",
      error: "Invalid or missing X-API-Key header"
    });
  }
  trace.push({ layer: "API Gateway", event: "API key verified" });

  const now = Date.now();
  const bucket = rateBuckets.get(key) || { count: 0, resetAt: now + WINDOW_MS };
  if (now > bucket.resetAt) {
    bucket.count = 0;
    bucket.resetAt = now + WINDOW_MS;
  }
  bucket.count += 1;
  rateBuckets.set(key, bucket);

  res.setHeader("X-Trace-Id", traceId);
  res.setHeader("X-RateLimit-Limit", String(RATE_LIMIT));
  res.setHeader("X-RateLimit-Remaining", String(Math.max(0, RATE_LIMIT - bucket.count)));

  if (bucket.count > RATE_LIMIT) {
    return res.status(429).json({ traceId, layer: "API Gateway", error: "Rate limit exceeded" });
  }
  trace.push({ layer: "API Gateway", event: `Rate check passed (${bucket.count}/${RATE_LIMIT})` });

  req.traceId = traceId;
  req.trace = trace;
  next();
}

function listOrdersFromDb(trace) {
  trace.push({ layer: "Database (SQLite)", event: "SELECT * FROM orders" });
  return db.prepare("SELECT id, customer, item, amount, status FROM orders").all();
}

function insertOrderInDb(order, trace) {
  trace.push({ layer: "Database (SQLite)", event: "INSERT INTO orders (...)" });
  const stmt = db.prepare("INSERT INTO orders (customer, item, amount, status) VALUES (?, ?, ?, ?)");
  const info = stmt.run(order.customer, order.item, order.amount, "CONFIRMED");
  return db.prepare("SELECT id, customer, item, amount, status FROM orders WHERE id = ?").get(info.lastInsertRowid);
}

app.get("/api/orders", apiGateway, (req, res) => {
  req.trace.push({ layer: "Application Server", event: "Invoked OrderService.getOrders()" });
  const rows = listOrdersFromDb(req.trace);
  req.trace.push({ layer: "API Gateway", event: "Returning HTTP 200 JSON response to Client" });
  res.status(200).json({ traceId: req.traceId, count: rows.length, data: rows, trace: req.trace });
});

app.post("/api/orders", apiGateway, (req, res) => {
  req.trace.push({ layer: "Application Server", event: "Validated payload in OrderService.createOrder()" });
  const { customer, item, amount } = req.body;
  if (!customer || !item || amount === undefined) {
    return res.status(400).json({ traceId: req.traceId, error: "customer, item and amount are required" });
  }
  const created = insertOrderInDb({ customer: String(customer), item: String(item), amount: Number(amount) }, req.trace);
  req.trace.push({ layer: "API Gateway", event: "Returning HTTP 201 JSON response to Client" });
  res.status(201).json({ traceId: req.traceId, data: created, trace: req.trace });
});

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

const PORT = process.env.PORT || 3013;
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Practical 13 server running at http://localhost:${PORT}`);
  });
}

module.exports = app;
