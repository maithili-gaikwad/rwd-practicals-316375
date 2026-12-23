const fs = require("fs");
const path = require("path");

function readJsonStudents(filePath) {
  const raw = fs.readFileSync(filePath, "utf8");
  const parsed = JSON.parse(raw);
  return parsed.students;
}

function readTag(block, tag) {
  const regex = new RegExp(`<${tag}>([\\s\\S]*?)<\\/${tag}>`);
  const match = block.match(regex);
  return match ? match[1].trim() : "";
}

function readXmlStudents(filePath) {
  const raw = fs.readFileSync(filePath, "utf8");
  const blocks = raw.match(/<student>[\s\S]*?<\/student>/g) || [];
  return blocks.map((block) => ({
    rollNo: Number(readTag(block, "rollNo")),
    name: readTag(block, "name"),
    branch: readTag(block, "branch"),
    marks: Number(readTag(block, "marks")),
    email: readTag(block, "email")
  }));
}

function convertToXml(students) {
  const rows = students
    .map(
      (s) =>
        `  <student>\n    <rollNo>${s.rollNo}</rollNo>\n    <name>${s.name}</name>\n    <branch>${s.branch}</branch>\n    <marks>${s.marks}</marks>\n    <email>${s.email}</email>\n  </student>`
    )
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<students>\n${rows}\n</students>`;
}

function printSummary(label, students) {
  console.log(`\n=== ${label} ===`);
  console.table(students);
  const avg = students.reduce((sum, s) => sum + s.marks, 0) / students.length;
  const topper = students.reduce((best, s) => (s.marks > best.marks ? s : best), students[0]);
  console.log(`Total Students : ${students.length}`);
  console.log(`Average Marks  : ${avg.toFixed(2)}`);
  console.log(`Top Scorer     : ${topper.name} (${topper.marks})`);
}

function main() {
  const jsonFile = path.join(__dirname, "students.json");
  const xmlFile = path.join(__dirname, "students.xml");

  const fromJson = readJsonStudents(jsonFile);
  const fromXml = readXmlStudents(xmlFile);

  printSummary("Parsed from students.json", fromJson);
  printSummary("Parsed from students.xml", fromXml);

  const recordsMatch = JSON.stringify(fromJson) === JSON.stringify(fromXml);
  console.log(`\nJSON and XML datasets identical: ${recordsMatch}`);
  console.log("\n=== Generated XML Preview (First Record) ===");
  console.log(convertToXml([fromJson[0]]));
}

if (require.main === module) {
  main();
}

module.exports = { readJsonStudents, readXmlStudents, convertToXml };
