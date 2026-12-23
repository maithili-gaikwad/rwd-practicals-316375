class BookDAO {
  constructor(db) {
    this.db = db;
  }

  mapRow(row) {
    if (!row) return null;
    return {
      id: row.id,
      title: row.title,
      author: row.author,
      category: row.category,
      isbn: row.isbn,
      available: Boolean(row.available),
      createdAt: row.created_at
    };
  }

  findAll({ q = "", category = "", available = "" } = {}) {
    const conditions = [];
    const params = [];

    if (q) {
      conditions.push("(LOWER(title) LIKE ? OR LOWER(author) LIKE ? OR LOWER(isbn) LIKE ?)");
      const pattern = `%${String(q).trim().toLowerCase()}%`;
      params.push(pattern, pattern, pattern);
    }

    if (category) {
      conditions.push("LOWER(category) = ?");
      params.push(String(category).trim().toLowerCase());
    }

    if (available === "true" || available === "false") {
      conditions.push("available = ?");
      params.push(available === "true" ? 1 : 0);
    }

    const where = conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";
    const rows = this.db
      .prepare(`SELECT id, title, author, category, isbn, available, created_at FROM books ${where} ORDER BY id ASC`)
      .all(...params);
    return rows.map((r) => this.mapRow(r));
  }

  findById(id) {
    const row = this.db
      .prepare("SELECT id, title, author, category, isbn, available, created_at FROM books WHERE id = ?")
      .get(id);
    return this.mapRow(row);
  }

  insert(book) {
    const stmt = this.db.prepare(
      "INSERT INTO books (title, author, category, isbn, available, created_at) VALUES (?, ?, ?, ?, ?, ?)"
    );
    const info = stmt.run(
      book.title,
      book.author,
      book.category,
      book.isbn,
      book.available ? 1 : 0,
      new Date().toISOString()
    );
    return this.findById(Number(info.lastInsertRowid));
  }

  update(id, book) {
    const stmt = this.db.prepare(
      "UPDATE books SET title = ?, author = ?, category = ?, isbn = ?, available = ? WHERE id = ?"
    );
    const info = stmt.run(
      book.title,
      book.author,
      book.category,
      book.isbn,
      book.available ? 1 : 0,
      id
    );
    if (info.changes === 0) return null;
    return this.findById(id);
  }

  updateAvailability(id, available) {
    const info = this.db
      .prepare("UPDATE books SET available = ? WHERE id = ?")
      .run(available ? 1 : 0, id);
    if (info.changes === 0) return null;
    return this.findById(id);
  }

  deleteById(id) {
    const info = this.db.prepare("DELETE FROM books WHERE id = ?").run(id);
    return info.changes > 0;
  }

  getStats() {
    const totals = this.db
      .prepare(
        "SELECT COUNT(*) AS total, SUM(CASE WHEN available = 1 THEN 1 ELSE 0 END) AS availableCount FROM books"
      )
      .get();
    const byCategory = this.db
      .prepare("SELECT category, COUNT(*) AS count FROM books GROUP BY category ORDER BY count DESC")
      .all();
    return {
      totalBooks: totals.total || 0,
      availableBooks: totals.availableCount || 0,
      checkedOutBooks: (totals.total || 0) - (totals.availableCount || 0),
      categories: byCategory
    };
  }
}

module.exports = BookDAO;
