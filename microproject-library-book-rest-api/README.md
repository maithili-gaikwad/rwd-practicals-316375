# Micro-Project: Library Book Management REST API

MSBTE Semester 6 (K Scheme) — **RESTful Web Designing and Internet Data Exchange (316375)**

## Overview
A full-stack **Library Book Management REST API** built with **Node.js**, **Express.js**, and **SQLite** using the **DAO pattern**, supporting:
- Full CRUD operations on book records (`id`, `title`, `author`, `category`, `isbn`, `available`)
- Search and filtering by keyword (`?q=`), category (`?category=`), and availability (`?available=true|false`)
- Availability toggle (`PATCH /api/books/:id/availability`) for check-out and return workflows
- JSON and XML content negotiation (`?format=xml` or `Accept: application/xml`)
- HATEOAS hypermedia `_links` on every resource
- Interactive browser dashboard using Fetch API without page reloads
- OpenAPI 3.0 specification (`openapi.json`), Postman collection (`postman_collection.json`), and automated test suite (`test_api.js`)

## API Endpoints

| Method | Endpoint | Description |
| :---: | :--- | :--- |
| `GET` | `/api/books` | List or search books (JSON/XML) |
| `GET` | `/api/books/:id` | Retrieve single book by ID (JSON/XML) |
| `POST` | `/api/books` | Add a new book |
| `PUT` | `/api/books/:id` | Update a book record |
| `PATCH` | `/api/books/:id/availability` | Update or toggle availability status |
| `DELETE` | `/api/books/:id` | Delete a book record |
| `GET` | `/api/stats` | Library totals and category counts |
| `GET` | `/api/docs` | OpenAPI 3.0.3 JSON specification |

## Run & Test
From the repository root (after `npm install`):
```bash
node microproject-library-book-rest-api/server.js
```
Open `http://localhost:3020` in the browser.

Run automated tests:
```bash
node microproject-library-book-rest-api/test_api.js
```
