# Practical 11: Receive and Display REST API Responses Dynamically using AJAX

- **Course:** RESTful Web Designing and Internet Data Exchange (316375)
- **Course Outcome:** CO4 — Use AJAX to consume and process REST APIs
- **LLO 11.1:** Receive REST API responses using AJAX and display the response data dynamically on a web page

## 1. Aim
Receive REST API responses via `XMLHttpRequest`, inspect response status codes and custom headers (`X-Total-Count`), and dynamically update DOM cards in real time with live search, filtering, and status updates.

---

## 2. Files
- `server.js` — Express REST API with `GET /api/employees` (supporting `?q=` and `?department=`) and `PATCH /api/employees/:id/status`.
- `index.html` — AJAX client dynamically rendering employee cards and HTTP metadata on every interaction.

---

## 3. Run Application
```bash
node server.js
```
Open `http://localhost:3011` to search, filter, and toggle employee active states dynamically.

---

## 4. Conclusion
Inspecting `XMLHttpRequest` status, headers, and response payloads allows web applications to render live updates and handle server or network errors gracefully.
