const express = require("express");

const app = express();
app.use(express.json());

let tasks = [
  { id: 1, title: "Design API endpoints", priority: "high", done: false },
  { id: 2, title: "Test status codes in Postman", priority: "medium", done: true }
];
let nextId = 3;

app.get("/api/tasks", (req, res) => {
  res.status(200).json({ status: "success", count: tasks.length, data: tasks });
});

app.get("/api/tasks/:id", (req, res) => {
  const id = Number(req.params.id);
  if (Number.isNaN(id) || id <= 0) {
    return res.status(400).json({ status: "error", code: 400, message: "Task ID must be a positive number" });
  }
  const task = tasks.find((t) => t.id === id);
  if (!task) {
    return res.status(404).json({ status: "error", code: 404, message: `Task ${id} not found` });
  }
  res.status(200).json({ status: "success", data: task });
});

app.post("/api/tasks", (req, res) => {
  const { title, priority = "medium", done = false } = req.body;
  if (!title || String(title).trim().length < 3) {
    return res.status(400).json({
      status: "error",
      code: 400,
      message: "Field title is required and must be at least 3 characters"
    });
  }
  const allowed = ["low", "medium", "high"];
  if (!allowed.includes(priority)) {
    return res.status(422).json({
      status: "error",
      code: 422,
      message: "Priority must be one of: low, medium, high"
    });
  }
  const duplicate = tasks.some((t) => t.title.toLowerCase() === String(title).trim().toLowerCase());
  if (duplicate) {
    return res.status(409).json({
      status: "error",
      code: 409,
      message: "A task with this title already exists"
    });
  }
  const task = { id: nextId++, title: String(title).trim(), priority, done: Boolean(done) };
  tasks.push(task);
  res.status(201).json({ status: "success", data: task });
});

app.put("/api/tasks/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = tasks.findIndex((t) => t.id === id);
  if (index === -1) {
    return res.status(404).json({ status: "error", code: 404, message: `Task ${id} not found` });
  }
  const { title, priority = "medium", done = false } = req.body;
  if (!title || String(title).trim().length < 3) {
    return res.status(400).json({ status: "error", code: 400, message: "Valid title is required" });
  }
  tasks[index] = { id, title: String(title).trim(), priority, done: Boolean(done) };
  res.status(200).json({ status: "success", data: tasks[index] });
});

app.delete("/api/tasks/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = tasks.findIndex((t) => t.id === id);
  if (index === -1) {
    return res.status(404).json({ status: "error", code: 404, message: `Task ${id} not found` });
  }
  tasks.splice(index, 1);
  res.status(204).send();
});

app.get("/api/simulate-error", (req, res, next) => {
  next(new Error("Simulated unexpected server failure"));
});

app.use((req, res) => {
  res.status(404).json({ status: "error", code: 404, message: `Route ${req.method} ${req.originalUrl} does not exist` });
});

app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({ status: "error", code: 400, message: "Malformed JSON in request body" });
  }
  res.status(500).json({ status: "error", code: 500, message: err.message || "Internal server error" });
});

const PORT = process.env.PORT || 3004;
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Practical 04 server running at http://localhost:${PORT}`);
  });
}

module.exports = app;
