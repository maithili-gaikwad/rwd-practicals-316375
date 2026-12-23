# Practical 07: REST Resource Representations using JSON and XML

- **Course:** RESTful Web Designing and Internet Data Exchange (316375)
- **Course Outcome:** CO3 — Design REST resources using JSON and XML
- **LLO 7.1:** Create and process REST resource representations using JSON/XML

## 1. Aim
Serve customer and student resources in both JSON and XML representations using content negotiation (`Accept` header or `?format=json|xml`) and display the converted representation in a web interface.

---

## 2. Endpoints

| Endpoint | Format Selection | Response Content-Type |
| :--- | :--- | :--- |
| `GET /api/customers?format=json` | JSON | `application/json` |
| `GET /api/customers?format=xml` | XML | `application/xml` |
| `GET /api/students` (`Accept: application/xml`) | Content Negotiation | `application/xml` |

---

## 3. Run Application
```bash
node server.js
```
Open `http://localhost:3007` in the browser to switch between JSON and XML formats.

---

## 4. Conclusion
A single REST resource can be converted into multiple representations such as JSON and XML according to client requirements without changing the underlying resource URI.
