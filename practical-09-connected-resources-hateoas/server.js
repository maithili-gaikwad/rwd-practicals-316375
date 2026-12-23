const express = require("express");
const path = require("path");

const app = express();
app.use(express.json());
app.use(express.static(__dirname));

const students = [
  { id: 1, name: "Aarav Kulkarni", semester: 6, courseIds: [101, 102] },
  { id: 2, name: "Sneha Patil", semester: 6, courseIds: [101, 103] },
  { id: 3, name: "Rohan Deshmukh", semester: 6, courseIds: [102] }
];

const courses = [
  { id: 101, code: "316375", name: "RESTful Web Designing" },
  { id: 102, code: "316316", name: "Mobile Application Development" },
  { id: 103, code: "316317", name: "Network and Information Security" }
];

function linkStudent(s) {
  return {
    id: s.id,
    name: s.name,
    semester: s.semester,
    _links: {
      self: { href: `/api/students/${s.id}`, method: "GET" },
      courses: { href: `/api/students/${s.id}/courses`, method: "GET" },
      collection: { href: "/api/students", method: "GET" }
    }
  };
}

function linkCourse(c) {
  return {
    id: c.id,
    code: c.code,
    name: c.name,
    _links: {
      self: { href: `/api/courses/${c.id}`, method: "GET" },
      students: { href: `/api/courses/${c.id}/students`, method: "GET" },
      collection: { href: "/api/courses", method: "GET" }
    }
  };
}

app.get("/api", (req, res) => {
  res.status(200).json({
    service: "Student-Course Connected REST API",
    _links: {
      self: { href: "/api", method: "GET" },
      students: { href: "/api/students", method: "GET" },
      courses: { href: "/api/courses", method: "GET" }
    }
  });
});

app.get("/api/students", (req, res) => {
  res.status(200).json({
    count: students.length,
    data: students.map(linkStudent),
    _links: {
      self: { href: "/api/students", method: "GET" },
      courses: { href: "/api/courses", method: "GET" },
      root: { href: "/api", method: "GET" }
    }
  });
});

app.get("/api/students/:id", (req, res) => {
  const s = students.find((x) => x.id === Number(req.params.id));
  if (!s) {
    return res.status(404).json({ error: "Student not found" });
  }
  res.status(200).json(linkStudent(s));
});

app.get("/api/students/:id/courses", (req, res) => {
  const s = students.find((x) => x.id === Number(req.params.id));
  if (!s) {
    return res.status(404).json({ error: "Student not found" });
  }
  const enrolled = courses.filter((c) => s.courseIds.includes(c.id)).map(linkCourse);
  res.status(200).json({
    student: { id: s.id, name: s.name },
    enrolledCount: enrolled.length,
    courses: enrolled,
    _links: {
      self: { href: `/api/students/${s.id}/courses`, method: "GET" },
      student: { href: `/api/students/${s.id}`, method: "GET" }
    }
  });
});

app.get("/api/courses", (req, res) => {
  res.status(200).json({
    count: courses.length,
    data: courses.map(linkCourse),
    _links: {
      self: { href: "/api/courses", method: "GET" },
      students: { href: "/api/students", method: "GET" },
      root: { href: "/api", method: "GET" }
    }
  });
});

app.get("/api/courses/:id", (req, res) => {
  const c = courses.find((x) => x.id === Number(req.params.id));
  if (!c) {
    return res.status(404).json({ error: "Course not found" });
  }
  res.status(200).json(linkCourse(c));
});

app.get("/api/courses/:id/students", (req, res) => {
  const c = courses.find((x) => x.id === Number(req.params.id));
  if (!c) {
    return res.status(404).json({ error: "Course not found" });
  }
  const enrolled = students.filter((s) => s.courseIds.includes(c.id)).map(linkStudent);
  res.status(200).json({
    course: { id: c.id, code: c.code, name: c.name },
    studentCount: enrolled.length,
    students: enrolled,
    _links: {
      self: { href: `/api/courses/${c.id}/students`, method: "GET" },
      course: { href: `/api/courses/${c.id}`, method: "GET" }
    }
  });
});

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

const PORT = process.env.PORT || 3009;
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Practical 09 server running at http://localhost:${PORT}`);
  });
}

module.exports = app;
