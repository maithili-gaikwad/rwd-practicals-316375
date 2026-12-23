const knowledgeBase = [
  {
    intent: "rest_architecture",
    keywords: ["rest", "restful", "architecture", "constraints", "stateless", "principles"],
    answer:
      "REST (Representational State Transfer) is an architectural style based on stateless client-server communication, uniform interface, cacheability, layered system, and resource-based URIs.",
    followUps: ["What are HTTP methods?", "Explain HATEOAS"]
  },
  {
    intent: "http_methods",
    keywords: ["http", "method", "methods", "get", "post", "put", "patch", "delete", "crud"],
    answer:
      "Standard REST HTTP methods map to CRUD: GET retrieves resources, POST creates new resources, PUT replaces an existing resource, PATCH partially updates it, and DELETE removes it.",
    followUps: ["Explain HTTP status codes", "What is idempotency?"]
  },
  {
    intent: "status_codes",
    keywords: ["status", "code", "codes", "200", "201", "204", "400", "401", "404", "410", "500"],
    answer:
      "Common REST status codes: 200 OK, 201 Created, 204 No Content, 400 Bad Request, 401 Unauthorized, 404 Not Found, 409 Conflict, 410 Gone (retired API), and 500 Internal Server Error.",
    followUps: ["What is API versioning?", "Explain REST error handling"]
  },
  {
    intent: "json_xml",
    keywords: ["json", "xml", "data", "exchange", "format", "representation", "parse", "content-type"],
    answer:
      "JSON and XML are standard text-based data exchange formats. JSON is lightweight and native to JavaScript, whereas XML uses hierarchical tags and supports schemas. Clients select formats via Accept and Content-Type headers.",
    followUps: ["How does AJAX parse JSON?", "What is content negotiation?"]
  },
  {
    intent: "ajax_fetch",
    keywords: ["ajax", "xmlhttprequest", "fetch", "async", "reload", "client", "browser"],
    answer:
      "AJAX (using XMLHttpRequest or Fetch API) sends asynchronous HTTP requests to REST endpoints and updates the DOM dynamically without reloading the entire web page.",
    followUps: ["How to send POST using AJAX?", "Difference between JSON and XML"]
  },
  {
    intent: "hateoas",
    keywords: ["hateoas", "hypermedia", "links", "connected", "connectedness", "navigation"],
    answer:
      "HATEOAS (Hypermedia as the Engine of Application State) embeds _links inside REST responses so clients can discover related resources and valid next actions dynamically.",
    followUps: ["What is REST architecture?", "Explain URI addressability"]
  },
  {
    intent: "dao_pattern",
    keywords: ["dao", "database", "sqlite", "mysql", "data", "access", "object", "handler"],
    answer:
      "The Data Access Object (DAO) pattern isolates SQL and database operations into a dedicated layer, separating persistence logic from Express routes and business logic.",
    followUps: ["What is an API platform?", "Explain API lifecycle"]
  },
  {
    intent: "api_management",
    keywords: ["api", "platform", "gateway", "versioning", "lifecycle", "sunset", "deprecation", "retire", "monetization", "openapi", "swagger"],
    answer:
      "API management covers gateway security, rate limiting, OpenAPI/Swagger documentation, versioning (v1/v2), deprecation with Sunset headers, retirement (410 Gone), and usage-based monetization.",
    followUps: ["Explain HTTP status codes", "What is DAO pattern?"]
  }
];

function tokenize(text) {
  return String(text || "")
    .toLowerCase()
    .replace(/[^a-z0-9\s\-]/g, " ")
    .split(/\s+/)
    .filter(Boolean);
}

function answerQuery(query) {
  const cleaned = String(query || "").trim();
  if (!cleaned) {
    return {
      intent: "empty",
      confidence: 0,
      answer: "Please provide a question about REST APIs, HTTP methods, JSON/XML, AJAX, DAO, or API management.",
      followUps: ["What is REST?", "Explain HTTP methods", "What is DAO pattern?"]
    };
  }

  if (/^(hi|hello|hey|good morning|good evening)\b/i.test(cleaned)) {
    return {
      intent: "greeting",
      confidence: 1,
      answer:
        "Hello! I am the RWD RESTful API Assistant. Ask me about REST architecture, HTTP methods, status codes, JSON/XML, AJAX, HATEOAS, DAO pattern, or API versioning.",
      followUps: ["What is REST?", "Explain HTTP status codes", "How does AJAX work?"]
    };
  }

  const mathMatch = cleaned.match(/^(\d+(?:\.\d+)?)\s*([\+\-\*\/])\s*(\d+(?:\.\d+)?)$/);
  if (mathMatch) {
    const a = Number(mathMatch[1]);
    const op = mathMatch[2];
    const b = Number(mathMatch[3]);
    let val = 0;
    if (op === "+") val = a + b;
    else if (op === "-") val = a - b;
    else if (op === "*") val = a * b;
    else if (op === "/") val = b === 0 ? "undefined (division by zero)" : a / b;
    return {
      intent: "calculation",
      confidence: 1,
      answer: `${a} ${op} ${b} = ${val}`,
      followUps: ["What is REST?", "Explain HTTP methods"]
    };
  }

  const tokens = tokenize(cleaned);
  let best = null;
  let bestScore = 0;

  for (const entry of knowledgeBase) {
    let matches = 0;
    for (const token of tokens) {
      if (entry.keywords.includes(token)) {
        matches += 1;
      }
    }
    const score = matches / Math.max(1, Math.min(tokens.length, 4));
    if (score > bestScore) {
      bestScore = score;
      best = entry;
    }
  }

  if (best && bestScore > 0) {
    return {
      intent: best.intent,
      confidence: Number(Math.min(1, bestScore).toFixed(2)),
      answer: best.answer,
      followUps: best.followUps
    };
  }

  return {
    intent: "fallback",
    confidence: 0.1,
    answer:
      "I do not have a direct answer for that query yet. Try asking about REST principles, HTTP methods, status codes, JSON vs XML, AJAX, HATEOAS, DAO pattern, or API lifecycle.",
    followUps: ["What is REST?", "Explain HTTP methods", "What is API versioning?"]
  };
}

function listTopics() {
  return knowledgeBase.map((k) => ({ intent: k.intent, keywords: k.keywords.slice(0, 5) }));
}

module.exports = { answerQuery, listTopics };
