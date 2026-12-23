class StudentDAO {
  constructor(db) {
    this.db = db;
  }

  insert(student) {
    const stmt = this.db.prepare(
      "INSERT INTO students (roll_no, name, branch, marks) VALUES (?, ?, ?, ?)"
    );
    const info = stmt.run(student.rollNo, student.name, student.branch, student.marks);
    return this.findById(Number(info.lastInsertRowid));
  }

  findAll() {
    const rows = this.db.prepare("SELECT id, roll_no, name, branch, marks FROM students ORDER BY id ASC").all();
    return rows.map((r) => ({
      id: r.id,
      rollNo: r.roll_no,
      name: r.name,
      branch: r.branch,
      marks: r.marks
    }));
  }

  findById(id) {
    const r = this.db
      .prepare("SELECT id, roll_no, name, branch, marks FROM students WHERE id = ?")
      .get(id);
    if (!r) return null;
    return {
      id: r.id,
      rollNo: r.roll_no,
      name: r.name,
      branch: r.branch,
      marks: r.marks
    };
  }

  update(id, student) {
    const stmt = this.db.prepare(
      "UPDATE students SET roll_no = ?, name = ?, branch = ?, marks = ? WHERE id = ?"
    );
    const info = stmt.run(student.rollNo, student.name, student.branch, student.marks, id);
    if (info.changes === 0) return null;
    return this.findById(id);
  }

  deleteById(id) {
    const info = this.db.prepare("DELETE FROM students WHERE id = ?").run(id);
    return info.changes > 0;
  }
}

module.exports = StudentDAO;
