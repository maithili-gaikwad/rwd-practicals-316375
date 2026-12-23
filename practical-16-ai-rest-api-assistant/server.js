const express = require("express");
const path = require("path");
const { answerQuery, listTopics } = require("./assistantEngine");

const app = express();
app.use(express.json());
app.use(express.static(__dirname));

const history = [];
let nextId = 1;

app.get("/api/assistant/topics", (req, res) => {
  res.status(200).json({ topics: listTopics() });
});

app.get("/api/assistant/history", (req, res) => {
  res.status(200).json({ count: history.length, history });
});

app.delete("/api/assistant/history", (req, res) => {
  history.length = 0;
  res.status(200).json({ message: "Conversation history cleared" });
});

app.post("/api/assistant/query", (req, res) => {
  const { query } = req.body;
  if (!query || !String(query).trim()) {
    return res.status(400).json({ error: "Field query is required" });
  }
  const result = answerQuery(query);
  const record = {
    id: nextId++,
    query: String(query).trim(),
    ...result,
    timestamp: new Date().toISOString()
  };
  history.push(record);
  res.status(200).json(record);
});

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

const PORT = process.env.PORT || 3016;
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Practical 16 AI Assistant server running at http://localhost:${PORT}`);
  });
}

module.exports = app;
