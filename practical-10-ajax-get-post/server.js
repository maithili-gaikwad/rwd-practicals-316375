const express = require("express");
const path = require("path");

const app = express();
app.use(express.json());
app.use(express.static(__dirname));

let notes = [
  { id: 1, author: "Aarav", text: "AJAX sends HTTP requests without reloading the page.", createdAt: "2026-02-01T10:00:00.000Z" },
  { id: 2, author: "Sneha", text: "GET retrieves notes and POST adds new ones.", createdAt: "2026-02-01T10:15:00.000Z" }
];
let nextId = 3;

app.get("/api/notes", (req, res) => {
  res.status(200).json({ count: notes.length, notes });
});

app.post("/api/notes", (req, res) => {
  const { author, text } = req.body;
  if (!author || !text) {
    return res.status(400).json({ error: "Both author and text are required" });
  }
  const note = {
    id: nextId++,
    author: String(author).trim(),
    text: String(text).trim(),
    createdAt: new Date().toISOString()
  };
  notes.push(note);
  res.status(201).json(note);
});

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

const PORT = process.env.PORT || 3010;
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Practical 10 server running at http://localhost:${PORT}`);
  });
}

module.exports = app;
