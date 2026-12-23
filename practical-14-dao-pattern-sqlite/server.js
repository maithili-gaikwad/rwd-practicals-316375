const express = require("express");
const { createDatabase } = require("./db");
const StudentDAO = require("./studentDao");

function createApp(dbPath) {
  const app = express();
  app.use(express.json());

  const db = createDatabase(dbPath);
  const studentDao = new StudentDAO(db);

  app.get("/api/students", (req, res) => {
    const data = studentDao.findAll();
    res.status(200).json({ count: data.length, data });
  });

  app.get("/api/students/:id", (req, res) => {
    const record = studentDao.findById(Number(req.params.id));
    if (!record) {
      return res.status(404).json({ error: "Student not found" });
    }
    res.status(200).json(record);
  });

  app.post("/api/students", (req, res) => {
    const { rollNo, name, branch, marks } = req.body;
    if (!rollNo || !name || !branch || marks === undefined) {
      return res.status(400).json({ error: "rollNo, name, branch and marks are required" });
    }
    try {
      const created = studentDao.insert({
        rollNo: String(rollNo).trim(),
        name: String(name).trim(),
        branch: String(branch).trim(),
        marks: Number(marks)
      });
      res.status(201).json(created);
    } catch (err) {
      res.status(409).json({ error: err.message });
    }
  });

  app.put("/api/students/:id", (req, res) => {
    const { rollNo, name, branch, marks } = req.body;
    if (!rollNo || !name || !branch || marks === undefined) {
      return res.status(400).json({ error: "rollNo, name, branch and marks are required" });
    }
    try {
      const updated = studentDao.update(Number(req.params.id), {
        rollNo: String(rollNo).trim(),
        name: String(name).trim(),
        branch: String(branch).trim(),
        marks: Number(marks)
      });
      if (!updated) {
        return res.status(404).json({ error: "Student not found" });
      }
      res.status(200).json(updated);
    } catch (err) {
      res.status(409).json({ error: err.message });
    }
  });

  app.delete("/api/students/:id", (req, res) => {
    const deleted = studentDao.deleteById(Number(req.params.id));
    if (!deleted) {
      return res.status(404).json({ error: "Student not found" });
    }
    res.status(200).json({ message: "Student deleted" });
  });

  app.db = db;
  return app;
}

const PORT = process.env.PORT || 3014;
if (require.main === module) {
  const app = createApp();
  app.listen(PORT, () => {
    console.log(`Practical 14 DAO server running at http://localhost:${PORT}`);
  });
}

module.exports = { createApp };
