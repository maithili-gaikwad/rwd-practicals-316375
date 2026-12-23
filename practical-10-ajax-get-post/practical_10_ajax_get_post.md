# Practical 10: Send GET and POST REST Requests using AJAX

- **Course:** RESTful Web Designing and Internet Data Exchange (316375)
- **Course Outcome:** CO4 — Use AJAX to consume and process REST APIs
- **LLO 10.1:** Send REST requests using AJAX for client-server communication

## 1. Aim
Build a web application using `XMLHttpRequest` (AJAX) to send asynchronous `GET` and `POST` requests to a REST API (`/api/notes`) and update the page without reloading.

---

## 2. Files
- `server.js` — Express server providing `GET /api/notes` and `POST /api/notes`.
- `index.html` — Client page recording the initial page load timestamp and using `XMLHttpRequest` to fetch and submit notes asynchronously.

---

## 3. Run Application
```bash
node server.js
```
Open `http://localhost:3010`, submit new notes, and observe that the page load timestamp remains unchanged while the list updates immediately.

---

## 4. Conclusion
AJAX enables asynchronous client-server communication over REST APIs, improving responsiveness by avoiding full-page refreshes.
