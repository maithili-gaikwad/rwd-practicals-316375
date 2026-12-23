const express = require("express");
const path = require("path");

const app = express();
app.use(express.json());
app.use(express.static(__dirname));

const products = [
  { id: 1, name: "Wireless Mouse", category: "Accessories", price: 799, stock: 24 },
  { id: 2, name: "Mechanical Keyboard", category: "Accessories", price: 2499, stock: 12 },
  { id: 3, name: "USB-C Hub", category: "Adapters", price: 1299, stock: 18 },
  { id: 4, name: "24-inch Monitor", category: "Displays", price: 11500, stock: 7 },
  { id: 5, name: "HDMI Cable", category: "Adapters", price: 349, stock: 45 }
];

app.get("/api/products", (req, res) => {
  const { category } = req.query;
  const result = category
    ? products.filter((p) => p.category.toLowerCase() === String(category).toLowerCase())
    : products;
  res.status(200).json({ count: result.length, products: result });
});

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

const PORT = process.env.PORT || 3003;
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Practical 03 server running at http://localhost:${PORT}`);
  });
}

module.exports = app;
