const express = require("express");
const fs = require("fs");
const path = require("path");
const { createDatabase } = require("./db");
const BookDAO = require("./bookDao");
const { booksToXml, singleBookToXml } = require("./xmlFormatter");

function attachLinks(book) {
  return {
    ...book,
    _links: {
      self: { href: `/api/books/${book.id}`, method: "GET" },
      update: { href: `/api/books/${book.id}`, method: "PUT" },
      availability: { href: `/api/books/${book.id}/availability`, method: "PATCH" },
      delete: { href: `/api/books/${book.id}`, method: "DELETE" },
      collection: { href: "/api/books", method: "GET" }
    }
  };
}

function wantsXml(req) {
  const format = String(req.query.format || "").toLowerCase();
  const accept = String(req.headers.accept || "").toLowerCase();
  return format === "xml" || (format !== "json" && accept.includes("application/xml"));
}

function createApp(dbPath, seed = true) {
  const app = express();
  app.use(express.json());
  app.use(express.static(path.join(__dirname, "public")));

  const db = createDatabase(dbPath, seed);
  const bookDao = new BookDAO(db);

  app.get("/api/docs", (req, res) => {
    const spec = JSON.parse(fs.readFileSync(path.join(__dirname, "openapi.json"), "utf8"));
    res.status(200).json(spec);
  });

  app.get("/api/stats", (req, res) => {
    res.status(200).json(bookDao.getStats());
  });

  app.get("/api/books", (req, res) => {
    const books = bookDao.findAll({
      q: req.query.q || "",
      category: req.query.category || "",
      available: req.query.available || ""
    });
    if (wantsXml(req)) {
      res.setHeader("Content-Type", "application/xml; charset=utf-8");
      return res.status(200).send(booksToXml(books));
    }
    res.status(200).json({
      count: books.length,
      data: books.map(attachLinks)
    });
  });

  app.get("/api/books/:id", (req, res) => {
    const id = Number(req.params.id);
    if (Number.isNaN(id) || id <= 0) {
      return res.status(400).json({ error: "Book ID must be a positive number" });
    }
    const book = bookDao.findById(id);
    if (!book) {
      return res.status(404).json({ error: `Book with ID ${id} not found` });
    }
    if (wantsXml(req)) {
      res.setHeader("Content-Type", "application/xml; charset=utf-8");
      return res.status(200).send(singleBookToXml(book));
    }
    res.status(200).json(attachLinks(book));
  });

  app.post("/api/books", (req, res) => {
    const { title, author, category, isbn, available = true } = req.body;
    if (!title || !author || !category || !isbn) {
      return res.status(400).json({ error: "Fields title, author, category and isbn are required" });
    }
    try {
      const created = bookDao.insert({
        title: String(title).trim(),
        author: String(author).trim(),
        category: String(category).trim(),
        isbn: String(isbn).trim(),
        available: Boolean(available)
      });
      res.setHeader("Location", `/api/books/${created.id}`);
      res.status(201).json(attachLinks(created));
    } catch (err) {
      res.status(409).json({ error: "A book with this ISBN already exists" });
    }
  });

  app.put("/api/books/:id", (req, res) => {
    const id = Number(req.params.id);
    const { title, author, category, isbn, available = true } = req.body;
    if (!title || !author || !category || !isbn) {
      return res.status(400).json({ error: "Fields title, author, category and isbn are required" });
    }
    try {
      const updated = bookDao.update(id, {
        title: String(title).trim(),
        author: String(author).trim(),
        category: String(category).trim(),
        isbn: String(isbn).trim(),
        available: Boolean(available)
      });
      if (!updated) {
        return res.status(404).json({ error: `Book with ID ${id} not found` });
      }
      res.status(200).json(attachLinks(updated));
    } catch (err) {
      res.status(409).json({ error: "Duplicate ISBN conflict" });
    }
  });

  app.patch("/api/books/:id/availability", (req, res) => {
    const id = Number(req.params.id);
    const existing = bookDao.findById(id);
    if (!existing) {
      return res.status(404).json({ error: `Book with ID ${id} not found` });
    }
    const nextState =
      req.body && typeof req.body.available === "boolean" ? req.body.available : !existing.available;
    const updated = bookDao.updateAvailability(id, nextState);
    res.status(200).json(attachLinks(updated));
  });

  app.delete("/api/books/:id", (req, res) => {
    const id = Number(req.params.id);
    const deleted = bookDao.deleteById(id);
    if (!deleted) {
      return res.status(404).json({ error: `Book with ID ${id} not found` });
    }
    res.status(200).json({ message: `Book ${id} deleted` });
  });

  app.use((err, req, res, next) => {
    if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
      return res.status(400).json({ error: "Invalid JSON payload" });
    }
    res.status(500).json({ error: err.message || "Internal server error" });
  });

  app.db = db;
  return app;
}

const PORT = process.env.PORT || 3020;
if (require.main === module) {
  const app = createApp();
  app.listen(PORT, () => {
    console.log(`Library Book Management REST API running at http://localhost:${PORT}`);
  });
}

module.exports = { createApp };
