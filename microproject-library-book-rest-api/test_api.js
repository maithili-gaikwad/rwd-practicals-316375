const assert = require("assert");
const { createApp } = require("./server");

async function runTests() {
  const app = createApp(":memory:", true);
  const server = app.listen(0);
  const { port } = server.address();
  const base = `http://127.0.0.1:${port}`;

  try {
    const listRes = await fetch(`${base}/api/books`);
    assert.strictEqual(listRes.status, 200);
    const listJson = await listRes.json();
    assert.strictEqual(listJson.count, 5);
    assert.ok(listJson.data[0]._links.self.href.startsWith("/api/books/"));

    const xmlRes = await fetch(`${base}/api/books?format=xml`);
    assert.strictEqual(xmlRes.status, 200);
    assert.ok(xmlRes.headers.get("content-type").includes("application/xml"));
    const xmlText = await xmlRes.text();
    assert.ok(xmlText.includes("<library>") && xmlText.includes("<book>"));

    const searchRes = await fetch(`${base}/api/books?q=Clean&available=true`);
    const searchJson = await searchRes.json();
    assert.strictEqual(searchJson.count, 1);
    assert.strictEqual(searchJson.data[0].title, "Clean Code");

    const createRes = await fetch(`${base}/api/books`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: "API Security in Action",
        author: "Neil Madden",
        category: "API Design",
        isbn: "978-1617296024",
        available: true
      })
    });
    assert.strictEqual(createRes.status, 201);
    const created = await createRes.json();
    assert.strictEqual(created.title, "API Security in Action");

    const dupRes = await fetch(`${base}/api/books`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: "Duplicate",
        author: "Test",
        category: "API Design",
        isbn: "978-1617296024"
      })
    });
    assert.strictEqual(dupRes.status, 409);

    const patchRes = await fetch(`${base}/api/books/${created.id}/availability`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ available: false })
    });
    assert.strictEqual(patchRes.status, 200);
    const patched = await patchRes.json();
    assert.strictEqual(patched.available, false);

    const putRes = await fetch(`${base}/api/books/${created.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: "API Security in Action (2nd Ed)",
        author: "Neil Madden",
        category: "Security",
        isbn: "978-1617296024",
        available: true
      })
    });
    assert.strictEqual(putRes.status, 200);
    const updated = await putRes.json();
    assert.strictEqual(updated.category, "Security");

    const statsRes = await fetch(`${base}/api/stats`);
    assert.strictEqual(statsRes.status, 200);
    const stats = await statsRes.json();
    assert.strictEqual(stats.totalBooks, 6);

    const delRes = await fetch(`${base}/api/books/${created.id}`, { method: "DELETE" });
    assert.strictEqual(delRes.status, 200);

    const missingRes = await fetch(`${base}/api/books/${created.id}`);
    assert.strictEqual(missingRes.status, 404);

    console.log("All Library Book Management REST API tests passed.");
  } finally {
    server.close();
    app.db.close();
  }
}

runTests().catch((err) => {
  console.error(err);
  process.exit(1);
});
