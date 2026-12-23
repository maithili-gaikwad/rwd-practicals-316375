const express = require("express");
const path = require("path");

const app = express();
app.use(express.json());
app.use(express.static(__dirname));

const courses = [
  { code: "316375", title: "RESTful Web Designing and Internet Data Exchange", credits: 3 },
  { code: "316316", title: "Mobile Application Development", credits: 4 },
  { code: "316317", title: "Network and Information Security", credits: 4 }
];

let students = [
  { id: 1, name: "Aarav Kulkarni", branch: "CO", semester: 6, marks: 88 },
  { id: 2, name: "Sneha Patil", branch: "CO", semester: 6, marks: 93 },
  { id: 3, name: "Rohan Deshmukh", branch: "IF", semester: 6, marks: 81 }
];
let nextId = 4;

app.get("/api/courses", (req, res) => {
  res.status(200).json({ readOnly: true, count: courses.length, data: courses });
});

app.all("/api/courses", (req, res) => {
  res.setHeader("Allow", "GET");
  res.status(405).json({ error: "Method Not Allowed: /api/courses is a read-only resource" });
});

app.get("/api/students", (req, res) => {
  const { branch } = req.query;
  const list = branch
    ? students.filter((s) => s.branch.toLowerCase() === String(branch).toLowerCase())
    : students;
  res.status(200).json({ count: list.length, data: list });
});

app.get("/api/students/:id", (req, res) => {
  const student = students.find((s) => s.id === Number(req.params.id));
  if (!student) {
    return res.status(404).json({ error: "Student not found" });
  }
  res.status(200).json(student);
});

app.post("/api/students", (req, res) => {
  const { name, branch, semester, marks } = req.body;
  if (!name || !branch || semester === undefined || marks === undefined) {
    return res.status(400).json({ error: "name, branch, semester and marks are required" });
  }
  const created = {
    id: nextId++,
    name: String(name).trim(),
    branch: String(branch).trim().toUpperCase(),
    semester: Number(semester),
    marks: Number(marks)
  };
  students.push(created);
  res.status(201).json(created);
});

app.put("/api/students/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = students.findIndex((s) => s.id === id);
  if (index === -1) {
    return res.status(404).json({ error: "Student not found" });
  }
  const { name, branch, semester, marks } = req.body;
  if (!name || !branch || semester === undefined || marks === undefined) {
    return res.status(400).json({ error: "name, branch, semester and marks are required" });
  }
  students[index] = {
    id,
    name: String(name).trim(),
    branch: String(branch).trim().toUpperCase(),
    semester: Number(semester),
    marks: Number(marks)
  };
  res.status(200).json(students[index]);
});

app.delete("/api/students/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = students.findIndex((s) => s.id === id);
  if (index === -1) {
    return res.status(404).json({ error: "Student not found" });
  }
  const removed = students.splice(index, 1)[0];
  res.status(200).json({ message: "Student deleted", data: removed });
});

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

const PORT = process.env.PORT || 3008;
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Practical 08 server running at http://localhost:${PORT}`);
  });
}

module.exports = app;
