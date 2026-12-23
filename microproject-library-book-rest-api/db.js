const path = require("path");
const { DatabaseSync } = require("node:sqlite");

const seedBooks = [
  {
    title: "RESTful Web Services",
    author: "Leonard Richardson & Sam Ruby",
    category: "Web Development",
    isbn: "978-1-4493-5806-8",
    available: 1
  },
  {
    title: "RESTful Web API Patterns and Practices Cookbook",
    author: "Mike Amundsen",
    category: "API Design",
    isbn: "978-9355421845",
    available: 1
  },
  {
    title: "Pro RESTful APIs with Micronaut",
    author: "Sanjay Patni",
    category: "API Design",
    isbn: "979-8-8688-1243-9",
    available: 0
  },
  {
    title: "Clean Code",
    author: "Robert C. Martin",
    category: "Software Engineering",
    isbn: "978-0-13-235088-4",
    available: 1
  },
  {
    title: "Designing Data-Intensive Applications",
    author: "Martin Kleppmann",
    category: "Databases",
    isbn: "978-1-4493-7332-0",
    available: 1
  }
];

function createDatabase(dbPath = path.join(__dirname, "library.db"), seed = true) {
  const db = new DatabaseSync(dbPath);
  db.exec(`
    CREATE TABLE IF NOT EXISTS books (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      author TEXT NOT NULL,
      category TEXT NOT NULL,
      isbn TEXT UNIQUE NOT NULL,
      available INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL
    )
  `);

  if (seed) {
    const countRow = db.prepare("SELECT COUNT(*) AS count FROM books").get();
    if (countRow.count === 0) {
      const insert = db.prepare(
        "INSERT INTO books (title, author, category, isbn, available, created_at) VALUES (?, ?, ?, ?, ?, ?)"
      );
      const now = new Date().toISOString();
      for (const b of seedBooks) {
        insert.run(b.title, b.author, b.category, b.isbn, b.available, now);
      }
    }
  }

  return db;
}

module.exports = { createDatabase };
