# Practical 05: Design REST Resources for Student Management System

- **Course:** RESTful Web Designing and Internet Data Exchange (316375)
- **Course Outcome:** CO2 — Develop and test basic REST APIs
- **LLO 5.1:** Identify and design resources for a RESTful application

## 1. Aim
Identify datasets, model primary and nested resources for a **Student Management System**, define a formal resource schema, and expose the modeled resources over RESTful endpoints.

---

## 2. Resource Model & Dataset Mapping

| Resource | Collection URI | Single Resource URI | Key Attributes |
| :--- | :--- | :--- | :--- |
| Departments | `/api/departments` | `/api/departments/:departmentId` | `id`, `code`, `name`, `hod` |
| Students | `/api/students` | `/api/students/:studentId` | `id`, `rollNo`, `name`, `departmentId`, `semester`, `cgpa` |
| Department Students | `/api/departments/:departmentId/students` | — | Filtered students belonging to a department |
| Attendance | `/api/students/:studentId/attendance` | — | `studentId`, `month`, `presentDays`, `totalDays`, `percentage` |

---

## 3. Run Server
```bash
node server.js
```
Inspect the full schema at `GET http://localhost:3005/api/schema` and test nested resources like `GET http://localhost:3005/api/departments/1/students`.

---

## 4. Conclusion
Resource-Oriented Architecture models application entities as plural nouns with clear hierarchical relationships between parent and child resources.
