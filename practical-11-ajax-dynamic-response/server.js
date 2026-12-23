const express = require("express");
const path = require("path");

const app = express();
app.use(express.json());
app.use(express.static(__dirname));

const employees = [
  { id: 1, name: "Pratik Shinde", role: "Backend Developer", department: "Engineering", active: true },
  { id: 2, name: "Meera Joshi", role: "QA Analyst", department: "Testing", active: true },
  { id: 3, name: "Vikram Kulkarni", role: "API Architect", department: "Engineering", active: false },
  { id: 4, name: "Nisha Pawar", role: "UI Designer", department: "Design", active: true }
];

app.get("/api/employees", (req, res) => {
  const { q = "", department = "" } = req.query;
  const query = String(q).trim().toLowerCase();
  const dept = String(department).trim().toLowerCase();
  const filtered = employees.filter((e) => {
    const matchesQ = !query || e.name.toLowerCase().includes(query) || e.role.toLowerCase().includes(query);
    const matchesDept = !dept || e.department.toLowerCase() === dept;
    return matchesQ && matchesDept;
  });
  res.setHeader("X-Total-Count", String(filtered.length));
  res.status(200).json({ count: filtered.length, employees: filtered });
});

app.patch("/api/employees/:id/status", (req, res) => {
  const emp = employees.find((e) => e.id === Number(req.params.id));
  if (!emp) {
    return res.status(404).json({ error: "Employee not found" });
  }
  emp.active = !emp.active;
  res.status(200).json(emp);
});

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

const PORT = process.env.PORT || 3011;
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Practical 11 server running at http://localhost:${PORT}`);
  });
}

module.exports = app;
