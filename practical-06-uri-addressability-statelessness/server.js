const express = require("express");
const crypto = require("crypto");

const app = express();
app.use(express.json());

const validTokens = {
  "token-student-101": { userId: 101, role: "student", name: "Aarav" },
  "token-admin-900": { userId: 900, role: "admin", name: "Coordinator" }
};

const accounts = {
  "ACC-1001": { accountId: "ACC-1001", holder: "Aarav Kulkarni", balance: 15000, currency: "INR" },
  "ACC-1002": { accountId: "ACC-1002", holder: "Sneha Patil", balance: 24500, currency: "INR" }
};

const transactions = {
  "ACC-1001": [
    { txId: "TX-1", type: "credit", amount: 5000, date: "2026-01-10" },
    { txId: "TX-2", type: "debit", amount: 1200, date: "2026-01-14" }
  ],
  "ACC-1002": [
    { txId: "TX-3", type: "credit", amount: 8000, date: "2026-01-12" }
  ]
};

function authenticateStateless(req, res, next) {
  const authHeader = req.headers.authorization || "";
  const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7).trim() : "";
  const identity = validTokens[token];
  if (!identity) {
    return res.status(401).json({
      error: "Unauthorized",
      reason: "Stateless API requires valid Authorization: Bearer <token> on every request"
    });
  }
  req.user = identity;
  req.requestId = req.headers["x-request-id"] || crypto.randomUUID();
  res.setHeader("X-Request-Id", req.requestId);
  res.setHeader("Cache-Control", "no-store");
  next();
}

app.get("/api/accounts", authenticateStateless, (req, res) => {
  res.status(200).json({
    requestId: req.requestId,
    authenticatedAs: req.user,
    sessionStoredOnServer: false,
    resources: Object.values(accounts).map((a) => ({
      ...a,
      uri: `/api/accounts/${a.accountId}`
    }))
  });
});

app.get("/api/accounts/:accountId", authenticateStateless, (req, res) => {
  const account = accounts[req.params.accountId];
  if (!account) {
    return res.status(404).json({ error: "Account not found" });
  }
  res.status(200).json({
    requestId: req.requestId,
    authenticatedAs: req.user.name,
    uri: `/api/accounts/${account.accountId}`,
    data: account
  });
});

app.get("/api/accounts/:accountId/transactions", authenticateStateless, (req, res) => {
  const account = accounts[req.params.accountId];
  if (!account) {
    return res.status(404).json({ error: "Account not found" });
  }
  const typeFilter = req.query.type;
  let list = transactions[account.accountId] || [];
  if (typeFilter) {
    list = list.filter((t) => t.type === typeFilter);
  }
  res.status(200).json({
    requestId: req.requestId,
    accountUri: `/api/accounts/${account.accountId}`,
    count: list.length,
    transactions: list
  });
});

const PORT = process.env.PORT || 3006;
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Practical 06 server running at http://localhost:${PORT}`);
  });
}

module.exports = app;
