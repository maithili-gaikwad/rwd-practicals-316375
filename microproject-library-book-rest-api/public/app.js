const tableEl = document.getElementById("bookTable");
const searchEl = document.getElementById("searchInput");
const categoryFilterEl = document.getElementById("categoryFilter");
const availabilityFilterEl = document.getElementById("availabilityFilter");
const formMsgEl = document.getElementById("formMsg");
const xmlPanel = document.getElementById("xmlPanel");
const xmlOutput = document.getElementById("xmlOutput");

async function loadStats() {
  const res = await fetch("/api/stats");
  const stats = await res.json();
  document.getElementById("totalBooks").textContent = stats.totalBooks;
  document.getElementById("availableBooks").textContent = stats.availableBooks;
  document.getElementById("checkedOutBooks").textContent = stats.checkedOutBooks;

  const current = categoryFilterEl.value;
  categoryFilterEl.innerHTML =
    '<option value="">All Categories</option>' +
    stats.categories.map((c) => `<option value="${c.category}">${c.category} (${c.count})</option>`).join("");
  categoryFilterEl.value = current;
}

function buildQueryParams() {
  const params = new URLSearchParams();
  if (searchEl.value.trim()) params.set("q", searchEl.value.trim());
  if (categoryFilterEl.value) params.set("category", categoryFilterEl.value);
  if (availabilityFilterEl.value) params.set("available", availabilityFilterEl.value);
  return params.toString();
}

async function loadBooks() {
  const query = buildQueryParams();
  const url = query ? `/api/books?${query}` : "/api/books";
  const res = await fetch(url);
  const payload = await res.json();

  if (payload.data.length === 0) {
    tableEl.innerHTML = '<tr><td colspan="7">No books found matching your filters.</td></tr>';
    return;
  }

  tableEl.innerHTML = payload.data
    .map(
      (b) => `<tr>
        <td>${b.id}</td>
        <td>${b.title}</td>
        <td>${b.author}</td>
        <td>${b.category}</td>
        <td>${b.isbn}</td>
        <td><span class="badge ${b.available ? "ok" : "out"}">${b.available ? "Available" : "Checked Out"}</span></td>
        <td>
          <button class="small" onclick="toggleAvailability(${b.id}, ${!b.available})">${b.available ? "Check Out" : "Return"}</button>
          <button class="small danger" onclick="deleteBook(${b.id})">Delete</button>
        </td>
      </tr>`
    )
    .join("");
}

async function refreshAll() {
  await Promise.all([loadStats(), loadBooks()]);
}

document.getElementById("bookForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const body = {
    title: document.getElementById("title").value,
    author: document.getElementById("author").value,
    category: document.getElementById("category").value,
    isbn: document.getElementById("isbn").value,
    available: document.getElementById("available").value === "true"
  };
  const res = await fetch("/api/books", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)
  });
  const data = await res.json();
  if (res.ok) {
    formMsgEl.style.color = "#1a7f37";
    formMsgEl.textContent = `Book "${data.title}" added (ID: ${data.id}).`;
    e.target.reset();
    await refreshAll();
  } else {
    formMsgEl.style.color = "#cf222e";
    formMsgEl.textContent = data.error || "Failed to add book.";
  }
});

async function toggleAvailability(id, available) {
  await fetch(`/api/books/${id}/availability`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ available })
  });
  await refreshAll();
}

async function deleteBook(id) {
  await fetch(`/api/books/${id}`, { method: "DELETE" });
  await refreshAll();
}

document.getElementById("xmlBtn").addEventListener("click", async () => {
  const query = buildQueryParams();
  const url = query ? `/api/books?${query}&format=xml` : "/api/books?format=xml";
  const res = await fetch(url, { headers: { Accept: "application/xml" } });
  xmlOutput.textContent = await res.text();
  xmlPanel.hidden = false;
});

document.getElementById("closeXmlBtn").addEventListener("click", () => {
  xmlPanel.hidden = true;
});

searchEl.addEventListener("input", loadBooks);
categoryFilterEl.addEventListener("change", loadBooks);
availabilityFilterEl.addEventListener("change", loadBooks);

refreshAll();
