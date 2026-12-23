const express = require("express");

const app = express();
app.use(express.json());

let items = [
  { id: 1, name: "Notebook", price: 60 },
  { id: 2, name: "Pen", price: 15 },
  { id: 3, name: "Folder", price: 40 }
];
let nextId = 4;

function buildMeta(req) {
  return {
    method: req.method,
    uri: req.originalUrl,
    headers: {
      host: req.headers.host || "",
      "user-agent": req.headers["user-agent"] || "",
      "content-type": req.headers["content-type"] || "",
      accept: req.headers.accept || ""
    },
    query: req.query,
    timestamp: new Date().toISOString()
  };
}

app.get("/api/items", (req, res) => {
  res.setHeader("X-API-Practical", "01");
  res.status(200).json({
    request: buildMeta(req),
    count: items.length,
    data: items
  });
});

app.get("/api/items/:id", (req, res) => {
  const id = Number(req.params.id);
  const item = items.find((x) => x.id === id);
  if (!item) {
    return res.status(404).json({
      request: buildMeta(req),
      error: "Item not found"
    });
  }
  res.status(200).json({
    request: buildMeta(req),
    data: item
  });
});

app.post("/api/items", (req, res) => {
  const { name, price } = req.body;
  if (!name || price === undefined) {
    return res.status(400).json({
      request: buildMeta(req),
      error: "Fields name and price are required"
    });
  }
  const created = { id: nextId++, name: String(name), price: Number(price) };
  items.push(created);
  res.setHeader("Location", `/api/items/${created.id}`);
  res.status(201).json({
    request: buildMeta(req),
    message: "Item created",
    data: created
  });
});

app.put("/api/items/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = items.findIndex((x) => x.id === id);
  if (index === -1) {
    return res.status(404).json({
      request: buildMeta(req),
      error: "Item not found"
    });
  }
  const { name, price } = req.body;
  if (!name || price === undefined) {
    return res.status(400).json({
      request: buildMeta(req),
      error: "Fields name and price are required"
    });
  }
  items[index] = { id, name: String(name), price: Number(price) };
  res.status(200).json({
    request: buildMeta(req),
    message: "Item updated",
    data: items[index]
  });
});

app.delete("/api/items/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = items.findIndex((x) => x.id === id);
  if (index === -1) {
    return res.status(404).json({
      request: buildMeta(req),
      error: "Item not found"
    });
  }
  const removed = items.splice(index, 1)[0];
  res.status(200).json({
    request: buildMeta(req),
    message: "Item deleted",
    data: removed
  });
});

const PORT = process.env.PORT || 3001;
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Practical 01 server running at http://localhost:${PORT}`);
  });
}

module.exports = app;
