const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
app.use(express.json());
app.use(express.static(__dirname));

const products = [
  { id: 1, name: "USB Drive 64GB", price: 599, currency: "INR", inStock: true },
  { id: 2, name: "Laptop Stand", price: 1199, currency: "INR", inStock: true }
];
let nextId = 3;

app.get("/api/docs", (req, res) => {
  const spec = JSON.parse(fs.readFileSync(path.join(__dirname, "openapi.json"), "utf8"));
  res.status(200).json(spec);
});

app.get("/api/v0/products", (req, res) => {
  res.setHeader("X-API-Version", "0.0");
  res.setHeader("X-API-Status", "retired");
  res.status(410).json({
    error: "Gone",
    message: "API v0 has been retired. Migrate to /api/v2/products.",
    replacement: "/api/v2/products"
  });
});

app.get("/api/v1/products", (req, res) => {
  res.setHeader("X-API-Version", "1.0");
  res.setHeader("Deprecation", "true");
  res.setHeader("Sunset", "Wed, 30 Sep 2026 23:59:59 GMT");
  res.setHeader("Link", "</api/v2/products>; rel=\"successor-version\"");
  res.status(200).json({
    version: "v1",
    deprecated: true,
    notice: "v1 is deprecated and scheduled for retirement. Use /api/v2/products.",
    items: products.map((p) => ({ id: p.id, title: p.name, cost: p.price }))
  });
});

app.get("/api/v2/products", (req, res) => {
  res.setHeader("X-API-Version", "2.0");
  res.setHeader("X-API-Status", "active");
  res.status(200).json({
    version: "v2",
    status: "active",
    count: products.length,
    data: products
  });
});

app.post("/api/v2/products", (req, res) => {
  const { name, price, currency = "INR", inStock = true } = req.body;
  if (!name || price === undefined) {
    return res.status(400).json({ error: "name and price are required" });
  }
  const created = {
    id: nextId++,
    name: String(name).trim(),
    price: Number(price),
    currency: String(currency),
    inStock: Boolean(inStock)
  };
  products.push(created);
  res.setHeader("X-API-Version", "2.0");
  res.status(201).json({ version: "v2", data: created });
});

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

const PORT = process.env.PORT || 3015;
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Practical 15 server running at http://localhost:${PORT}`);
  });
}

module.exports = app;
