# Practical 06: URI Addressability and Stateless Communication

- **Course:** RESTful Web Designing and Internet Data Exchange (316375)
- **Course Outcome:** CO2 — Develop and test basic REST APIs
- **LLO 6.1:** Design addressable resources using appropriate URIs and stateless communication

## 1. Aim
Design clean, addressable resource URIs for account records and demonstrate stateless HTTP communication where each request carries complete authentication context via headers rather than relying on server-side sessions.

---

## 2. Addressable URI Design

| URI | Description |
| :--- | :--- |
| `/api/accounts` | Collection of all accounts |
| `/api/accounts/ACC-1001` | Directly addressable single account |
| `/api/accounts/ACC-1001/transactions` | Nested transactions for a specific account |
| `/api/accounts/ACC-1001/transactions?type=credit` | Filtered view via query parameter |

---

## 3. Run Server or Automated Stateless Demo
```bash
node server.js
```
Or run the self-contained demonstration:
```bash
node stateless_demo.js
```

### Observed Behavior
1. Request without `Authorization` header returns `401 Unauthorized`.
2. Request with `Authorization: Bearer token-student-101` succeeds (`200 OK`).
3. A follow-up request omitting the header again returns `401 Unauthorized`, proving the server keeps no client session state.

---

## 4. Conclusion
Addressable URIs uniquely identify every resource, and stateless request handling improves scalability and reliability because each HTTP call is self-contained.
