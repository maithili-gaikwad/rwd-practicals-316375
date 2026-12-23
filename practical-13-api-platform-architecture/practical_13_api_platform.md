# Practical 13: API Platform Architecture and Component Interactions

- **Course:** RESTful Web Designing and Internet Data Exchange (316375)
- **Course Outcome:** CO5 — Describe API platform, data access and API management
- **LLO 13.1:** Demonstrate the basic architecture and components of an API platform

## 1. Aim
Design and demonstrate a layered API platform showing interactions between the **Client**, **API Gateway**, **Application Server**, and **SQLite Database**, including API key validation, rate limiting, and end-to-end request tracing.

---

## 2. Architecture Diagram

```mermaid
flowchart LR
    C[Client App] -->|HTTPS + X-API-Key| G[API Gateway: Auth, Rate Limit, Trace]
    G -->|Validated Request| S[Application Server: Order Service]
    S -->|SQL Queries| D[(SQLite Database)]
    D -->|Rows| S
    S -->|JSON Payload| G
    G -->|HTTP Response + Trace Headers| C
```

---

## 3. Run Application
```bash
node server.js
```
Open `http://localhost:3013` and execute `GET` or `POST` requests with a valid key (`rwd-demo-key-123`) or an invalid key to observe layer-by-layer trace output.

---

## 4. Conclusion
An API platform separates cross-cutting concerns such as authentication, throttling, and tracing at the API Gateway from core business logic and database persistence.
