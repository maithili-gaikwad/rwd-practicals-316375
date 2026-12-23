# Practical 04: REST API Endpoints, Status Codes and Error Handling

- **Course:** RESTful Web Designing and Internet Data Exchange (316375)
- **Course Outcome:** CO2 — Develop and test basic REST APIs
- **LLO 4.1:** Test REST API requests and responses using Postman and status codes

## 1. Aim
Develop REST API endpoints in Express.js with structured request/response bodies, standard HTTP status codes, input validation, and centralized error handling, and verify them using Postman.

---

## 2. Status Codes Demonstrated

| Status Code | Meaning | Endpoint Example |
| :---: | :--- | :--- |
| `200 OK` | Successful fetch/update | `GET /api/tasks`, `PUT /api/tasks/1` |
| `201 Created` | New resource added | `POST /api/tasks` |
| `204 No Content` | Resource deleted cleanly | `DELETE /api/tasks/2` |
| `400 Bad Request` | Invalid input or malformed JSON | `POST /api/tasks` with short/missing title |
| `404 Not Found` | Resource or route missing | `GET /api/tasks/999` |
| `409 Conflict` | Duplicate resource | `POST /api/tasks` with existing title |
| `422 Unprocessable Entity` | Invalid enum value | `POST /api/tasks` with invalid priority |
| `500 Internal Server Error` | Unhandled server exception | `GET /api/simulate-error` |

---

## 3. Run Server
```bash
node server.js
```
Import `postman_collection.json` in Postman and execute each request to verify status codes and JSON error structures.

---

## 4. Conclusion
Consistent HTTP status codes and structured JSON error payloads make REST APIs predictable and easier for clients to handle.
