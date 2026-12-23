function escapeXml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function bookToXml(book) {
  return [
    "  <book>",
    `    <id>${book.id}</id>`,
    `    <title>${escapeXml(book.title)}</title>`,
    `    <author>${escapeXml(book.author)}</author>`,
    `    <category>${escapeXml(book.category)}</category>`,
    `    <isbn>${escapeXml(book.isbn)}</isbn>`,
    `    <available>${book.available}</available>`,
    `    <createdAt>${escapeXml(book.createdAt)}</createdAt>`,
    "  </book>"
  ].join("\n");
}

function booksToXml(books) {
  const items = books.map(bookToXml).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<library>\n${items}\n</library>`;
}

function singleBookToXml(book) {
  return `<?xml version="1.0" encoding="UTF-8"?>\n${bookToXml(book).trim()}`;
}

module.exports = { booksToXml, singleBookToXml };
