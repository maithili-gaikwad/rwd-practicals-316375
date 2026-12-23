const express = require("express");
const path = require("path");

const app = express();
app.use(express.json());
app.use(express.static(__dirname));

const customers = [
  { id: 1, name: "Aditi Sawant", city: "Pune", plan: "Premium", active: true },
  { id: 2, name: "Karan Mehta", city: "Mumbai", plan: "Standard", active: true },
  { id: 3, name: "Pooja Nair", city: "Nashik", plan: "Basic", active: false }
];

const students = [
  { id: 101, name: "Siddharth Rao", branch: "CO", semester: 6, marks: 91 },
  { id: 102, name: "Riya Deshpande", branch: "IF", semester: 6, marks: 86 }
];

function escapeXml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function toXml(rootTag, itemTag, items) {
  const body = items
    .map((obj) => {
      const fields = Object.entries(obj)
        .map(([k, v]) => `    <${k}>${escapeXml(v)}</${k}>`)
        .join("\n");
      return `  <${itemTag}>\n${fields}\n  </${itemTag}>`;
    })
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<${rootTag}>\n${body}\n</${rootTag}>`;
}

function sendRepresentation(req, res, rootTag, itemTag, data) {
  const format = String(req.query.format || "").toLowerCase();
  const accept = String(req.headers.accept || "").toLowerCase();
  const wantsXml = format === "xml" || (format !== "json" && accept.includes("application/xml"));

  if (wantsXml) {
    res.setHeader("Content-Type", "application/xml; charset=utf-8");
    return res.status(200).send(toXml(rootTag, itemTag, data));
  }
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  return res.status(200).json({ count: data.length, [rootTag]: data });
}

app.get("/api/customers", (req, res) => {
  sendRepresentation(req, res, "customers", "customer", customers);
});

app.get("/api/students", (req, res) => {
  sendRepresentation(req, res, "students", "student", students);
});

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

const PORT = process.env.PORT || 3007;
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Practical 07 server running at http://localhost:${PORT}`);
  });
}

module.exports = app;
