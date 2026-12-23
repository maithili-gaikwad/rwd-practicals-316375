# Practical 03: Consume a REST API using Fetch API

- **Course:** RESTful Web Designing and Internet Data Exchange (316375)
- **Course Outcome:** CO1 — Identify REST architecture, web services and HTTP methods
- **LLO 3.1:** Consume and display REST API data using Fetch API

## 1. Aim
Consume a JSON REST API (`/api/products`) from a web page using the browser `fetch()` API and render the response data dynamically in an HTML table with category filtering.

---

## 2. Files
- `server.js` — Express server providing `GET /api/products` (with optional `?category=` filter) and serving `index.html`.
- `index.html` — Frontend page calling `fetch()` with `async`/`await`, validating `response.ok`, parsing JSON, and updating the table.

---

## 3. Run Application
```bash
node server.js
```
Open `http://localhost:3003` in a web browser.

---

## 4. Conclusion
The Fetch API provides a promise-based mechanism to consume RESTful JSON endpoints and render updated data cleanly in browser interfaces.
