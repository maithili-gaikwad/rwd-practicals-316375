const express = require("express");
const path = require("path");

const app = express();
app.use(express.json());
app.use(express.static(__dirname));

const examResults = {
  examination: "MSBTE Summer 2026",
  semester: 6,
  results: [
    {
      seatNo: "60101",
      student: { name: "Aarav Kulkarni", branch: "CO", email: "aarav@college.edu" },
      scores: { rwd: 92, mad: 86, nis: 89 },
      status: "Distinction"
    },
    {
      seatNo: "60102",
      student: { name: "Sneha Patil", branch: "CO", email: "sneha@college.edu" },
      scores: { rwd: 95, mad: 91, nis: 90 },
      status: "Distinction"
    },
    {
      seatNo: "60103",
      student: { name: "Rohan Deshmukh", branch: "IF", email: "rohan@college.edu" },
      scores: { rwd: 74, mad: 70, nis: 68 },
      status: "First Class"
    },
    {
      seatNo: "60104",
      student: { name: "Priya Joshi", branch: "IF", email: "priya@college.edu" },
      scores: { rwd: 84, mad: 80, nis: 82 },
      status: "Distinction"
    }
  ]
};

app.get("/api/results", (req, res) => {
  res.status(200).json(examResults);
});

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

const PORT = process.env.PORT || 3012;
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Practical 12 server running at http://localhost:${PORT}`);
  });
}

module.exports = app;
