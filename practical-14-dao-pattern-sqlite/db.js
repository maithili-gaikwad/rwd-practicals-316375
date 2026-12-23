const path = require("path");
const { DatabaseSync } = require("node:sqlite");

function createDatabase(dbPath = path.join(__dirname, "students.db")) {
  const db = new DatabaseSync(dbPath);
  db.exec(`
    CREATE TABLE IF NOT EXISTS students (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      roll_no TEXT UNIQUE NOT NULL,
      name TEXT NOT NULL,
      branch TEXT NOT NULL,
      marks INTEGER NOT NULL
    )
  `);
  return db;
}

module.exports = { createDatabase };
