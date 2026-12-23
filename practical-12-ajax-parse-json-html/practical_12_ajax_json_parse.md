# Practical 12: Fetch JSON Data via AJAX, Parse and Display Selected Fields

- **Course:** RESTful Web Designing and Internet Data Exchange (316375)
- **Course Outcome:** CO4 — Use AJAX to consume and process REST APIs
- **LLO 12.1:** Parse and display JSON data received from a REST API

## 1. Aim
Fetch nested JSON examination data from `/api/results` using `XMLHttpRequest`, parse it with `JSON.parse()`, filter and extract selected attributes, and render the results into an HTML table.

---

## 2. Files
- `server.js` — Express REST API serving nested JSON exam records at `GET /api/results`.
- `index.html` — AJAX client that parses the JSON response, computes subject averages, filters by branch and minimum marks, toggles optional email column display, and renders HTML rows.

---

## 3. Run Application
```bash
node server.js
```
Open `http://localhost:3012` to test JSON parsing and selective field rendering.

---

## 4. Conclusion
Combining AJAX with `JSON.parse()` allows client applications to extract, compute, filter, and selectively project nested JSON payloads into structured HTML views.
