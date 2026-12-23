# Practical 14: Database Operations using the DAO Pattern (SQLite)

- **Course:** RESTful Web Designing and Internet Data Exchange (316375)
- **Course Outcome:** CO5 — Describe API platform, data access and API management
- **LLO 14.1:** Implement database operations using the DAO pattern

## 1. Aim
Implement the **Data Access Object (DAO)** design pattern using SQLite (`node:sqlite`) to separate SQL persistence logic (`StudentDAO`) from Express REST route handlers and perform `insert`, `retrieve`, `update`, and `delete` operations.

---

## 2. Files
- `db.js` — Opens SQLite database and initializes the `students` table.
- `studentDao.js` — Encapsulates `insert`, `findAll`, `findById`, `update`, and `deleteById`.
- `server.js` — Express REST API invoking only `StudentDAO` methods.
- `demo_dao.js` — Standalone console script demonstrating all DAO CRUD methods directly.

---

## 3. Run Application
```bash
node demo_dao.js
```
Or launch the REST server:
```bash
node server.js
```

---

## 4. Conclusion
The DAO pattern decouples business/API layers from database queries, making persistence code modular, testable, and easy to migrate across storage engines.
