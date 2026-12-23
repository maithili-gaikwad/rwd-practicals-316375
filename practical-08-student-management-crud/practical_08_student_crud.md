# Practical 08: Read-Only and Read/Write REST Services (Student Management)

- **Course:** RESTful Web Designing and Internet Data Exchange (316375)
- **Course Outcome:** CO3 — Design REST resources using JSON and XML
- **LLO 8.1:** Implement read-only and read/write REST services using appropriate HTTP methods

## 1. Aim
Design RESTful URIs and implement both a read-only resource (`/api/courses`) and a read/write CRUD resource (`/api/students`) supporting `GET`, `POST`, `PUT`, and `DELETE`.

---

## 2. Endpoints

| Resource | Type | Supported Methods | Notes |
| :--- | :--- | :--- | :--- |
| `/api/courses` | Read-Only | `GET` | Other methods return `405 Method Not Allowed` with `Allow: GET` |
| `/api/students` | Read/Write | `GET`, `POST` | Supports `?branch=CO` filtering |
| `/api/students/:id` | Read/Write | `GET`, `PUT`, `DELETE` | Full single-student management |

---

## 3. Run Application
```bash
node server.js
```
Open `http://localhost:3008` to test CRUD operations from the web interface or call endpoints with cURL/Postman.

---

## 4. Conclusion
Separating read-only catalog endpoints from read/write entity endpoints enforces proper uniform interface semantics using standard HTTP methods.
