# Practical 09: Connected REST Resources (Student-Course HATEOAS)

- **Course:** RESTful Web Designing and Internet Data Exchange (316375)
- **Course Outcome:** CO3 — Design REST resources using JSON and XML
- **LLO 9.1:** Demonstrate connected REST resources using links and resource-based URLs

## 1. Aim
Implement related **Student** and **Course** REST resources embedding hypermedia `_links` (HATEOAS) so clients can discover and navigate between related entities using resource-based URIs.

---

## 2. Resource Graph

| Entry URI | Embedded Links |
| :--- | :--- |
| `/api` | Links to `/api/students` and `/api/courses` |
| `/api/students/:id` | `self`, `courses` (`/api/students/:id/courses`), `collection` |
| `/api/courses/:id` | `self`, `students` (`/api/courses/:id/students`), `collection` |

---

## 3. Run Application
```bash
node server.js
```
Open `http://localhost:3009` and click any generated hyperlink button to traverse between students and their enrolled courses.

---

## 4. Conclusion
Hypermedia links connect related resources cleanly, reducing client coupling to hardcoded URI paths and improving API discoverability.
