const app = require("./server");

async function runDemo() {
  const server = app.listen(0);
  const { port } = server.address();
  const base = `http://127.0.0.1:${port}`;

  try {
    const r1 = await fetch(`${base}/api/accounts/ACC-1001`);
    console.log("1. Request without token:", r1.status, await r1.json());

    const r2 = await fetch(`${base}/api/accounts/ACC-1001`, {
      headers: {
        Authorization: "Bearer token-student-101",
        "X-Request-Id": "REQ-001"
      }
    });
    console.log("2. Request with Bearer token:", r2.status, await r2.json());

    const r3 = await fetch(`${base}/api/accounts/ACC-1001/transactions?type=credit`, {
      headers: {
        Authorization: "Bearer token-student-101",
        "X-Request-Id": "REQ-002"
      }
    });
    console.log("3. Independent filtered sub-resource request:", r3.status, await r3.json());

    const r4 = await fetch(`${base}/api/accounts/ACC-1001`);
    console.log("4. Subsequent request without token (proves no server session):", r4.status, await r4.json());
  } finally {
    server.close();
  }
}

runDemo();
