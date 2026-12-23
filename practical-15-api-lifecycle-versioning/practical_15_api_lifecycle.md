# Practical 15: API Documentation, Versioning, Deprecation and Retirement

- **Course:** RESTful Web Designing and Internet Data Exchange (316375)
- **Course Outcome:** CO5 — Describe API platform, data access and API management
- **LLO 15.1:** Demonstrate basic API management and life-cycle operations

## 1. Aim
Create and document a versioned REST API using OpenAPI 3.0 (`openapi.json`) and demonstrate the API lifecycle stages: active version (`v2`), deprecated version (`v1` with `Deprecation` and `Sunset` headers), and retired version (`v0` returning `410 Gone`).

---

## 2. Lifecycle Stages Implemented

| Version | Endpoint | Lifecycle State | HTTP Status / Headers |
| :---: | :--- | :--- | :--- |
| `v0` | `/api/v0/products` | Retired | `410 Gone`, `X-API-Status: retired` |
| `v1` | `/api/v1/products` | Deprecated | `200 OK`, `Deprecation: true`, `Sunset`, `Link` |
| `v2` | `/api/v2/products` | Active | `200 OK` / `201 Created`, `X-API-Status: active` |
| Docs | `/api/docs` | OpenAPI 3.0.3 | `200 OK` JSON Specification |

---

## 3. Run Application
```bash
node server.js
```
Open `http://localhost:3015` or import `postman_collection.json` in Postman to inspect each lifecycle stage.

---

## 4. Conclusion
Explicit URI versioning, OpenAPI documentation, deprecation/sunset headers, and `410 Gone` responses allow API providers to evolve services cleanly without breaking active consumers unexpectedly.
