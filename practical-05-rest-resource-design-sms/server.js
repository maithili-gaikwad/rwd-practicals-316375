const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
app.use(express.json());

const departments = [
  { id: 1, code: "CO", name: "Computer Engineering", hod: "Prof. S. Deshpande" },
  { id: 2, code: "IF", name: "Information Technology", hod: "Prof. M. Kulkarni" }
];

const students = [
  { id: 1, rollNo: "CO601", name: "Neha Sharma", departmentId: 1, semester: 6, cgpa: 8.9 },
  { id: 2, rollNo: "CO602", name: "Omkar Jadhav", departmentId: 1, semester: 6, cgpa: 8.4 },
  { id: 3, rollNo: "IF601", name: "Tanvi More", departmentId: 2, semester: 6, cgpa: 9.1 }
];

const attendance = [
  { studentId: 1, month: "January", presentDays: 22, totalDays: 24 },
  { studentId: 2, month: "January", presentDays: 20, totalDays: 24 },
  { studentId: 3, month: "January", presentDays: 23, totalDays: 24 }
];

app.get("/api/schema", (req, res) => {
  const schema = JSON.parse(fs.readFileSync(path.join(__dirname, "resources_schema.json"), "utf8"));
  res.status(200).json(schema);
});

app.get("/api/departments", (req, res) => {
  res.status(200).json({ count: departments.length, data: departments });
});

app.get("/api/departments/:departmentId", (req, res) => {
  const dept = departments.find((d) => d.id === Number(req.params.departmentId));
  if (!dept) {
    return res.status(404).json({ error: "Department not found" });
  }
  res.status(200).json(dept);
});

app.get("/api/departments/:departmentId/students", (req, res) => {
  const departmentId = Number(req.params.departmentId);
  const dept = departments.find((d) => d.id === departmentId);
  if (!dept) {
    return res.status(404).json({ error: "Department not found" });
  }
  const list = students.filter((s) => s.departmentId === departmentId);
  res.status(200).json({ department: dept.name, count: list.length, data: list });
});

app.get("/api/students", (req, res) => {
  res.status(200).json({ count: students.length, data: students });
});

app.get("/api/students/:studentId", (req, res) => {
  const student = students.find((s) => s.id === Number(req.params.studentId));
  if (!student) {
    return res.status(404).json({ error: "Student not found" });
  }
  res.status(200).json(student);
});

app.get("/api/students/:studentId/attendance", (req, res) => {
  const studentId = Number(req.params.studentId);
  const records = attendance
    .filter((a) => a.studentId === studentId)
    .map((a) => ({
      ...a,
      percentage: Number(((a.presentDays / a.totalDays) * 100).toFixed(2))
    }));
  if (records.length === 0) {
    return res.status(404).json({ error: "No attendance records found for student" });
  }
  res.status(200).json({ studentId, records });
});

const PORT = process.env.PORT || 3005;
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Practical 05 server running at http://localhost:${PORT}`);
  });
}

module.exports = app;
