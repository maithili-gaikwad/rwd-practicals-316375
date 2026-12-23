# Practical 16: RESTful API-Based AI Assistant

- **Course:** RESTful Web Designing and Internet Data Exchange (316375)
- **Course Outcome:** CO5 — Describe API platform, data access and API management
- **LLO 16.1:** Identify the requirements of an AI-based RESTful API Assistant

## 1. Aim
Develop a RESTful API-based AI Assistant that accepts natural-language user queries over HTTP (`POST /api/assistant/query`), matches intent with confidence scoring, returns structured JSON answers with follow-up suggestions, and maintains query history.

---

## 2. Endpoints

| Method | Endpoint | Purpose |
| :---: | :--- | :--- |
| `POST` | `/api/assistant/query` | Submit a user query (`{"query": "..."}`) and receive intent, confidence, answer, and follow-ups |
| `GET` | `/api/assistant/history` | Retrieve previous query-response history |
| `DELETE` | `/api/assistant/history` | Clear query history |
| `GET` | `/api/assistant/topics` | List supported assistant knowledge intents |

---

## 3. Run Application
```bash
node server.js
```
Open `http://localhost:3016` to chat with the assistant or send `POST` requests to `/api/assistant/query`.

---

## 4. Conclusion
Exposing query processing through a RESTful JSON interface decouples the assistant engine from client interfaces, allowing web, mobile, and CLI consumers to integrate seamlessly.
