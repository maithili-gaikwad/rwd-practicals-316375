# Practical 01: HTTP Methods (GET, POST, PUT, DELETE) using Postman/cURL

- **Course:** RESTful Web Designing and Internet Data Exchange (316375)
- **Course Outcome:** CO1 — Identify REST architecture, web services and HTTP methods
- **LLO 1.1:** Perform REST operations using HTTP methods and RESTful URIs

## 1. Aim
Create a RESTful API in Node.js with Express.js and test `GET`, `POST`, `PUT`, and `DELETE` requests using Postman and cURL while observing URIs, request/response headers, status codes, and payloads.

---

## 2. Endpoints

| Method | URI | Purpose | Status Code |
| :---: | :--- | :--- | :---: |
| `GET` | `/api/items` | Retrieve all items | `200 OK` |
| `GET` | `/api/items/:id` | Retrieve item by ID | `200 OK` / `404 Not Found` |
| `POST` | `/api/items` | Create a new item | `201 Created` |
| `PUT` | `/api/items/:id` | Replace an existing item | `200 OK` / `404 Not Found` |
| `DELETE` | `/api/items/:id` | Remove an item | `200 OK` / `404 Not Found` |

---

## 3. Run Server & Test
```bash
node server.js
```

Run the commands from `curl_commands.txt` in another terminal or import `postman_collection.json` into Postman.

### Sample Observation (`POST /api/items`)
- **Request URI:** `http://localhost:3001/api/items`
- **Request Header:** `Content-Type: application/json`
- **Request Body:** `{"name": "Marker", "price": 25}`
- **Response Status:** `201 Created`
- **Response Header:** `Location: /api/items/4`

---

## 4. Conclusion
HTTP methods map cleanly onto resource operations on RESTful URIs, and inspecting headers along with response status codes confirms proper request-response exchange.
