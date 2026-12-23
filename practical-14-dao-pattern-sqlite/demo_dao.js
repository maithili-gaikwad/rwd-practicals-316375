const { createDatabase } = require("./db");
const StudentDAO = require("./studentDao");

function main() {
  const db = createDatabase(":memory:");
  const dao = new StudentDAO(db);

  const s1 = dao.insert({ rollNo: "CO601", name: "Aarav Kulkarni", branch: "CO", marks: 88 });
  const s2 = dao.insert({ rollNo: "CO602", name: "Sneha Patil", branch: "CO", marks: 94 });
  console.log("After Insert:", dao.findAll());

  const updated = dao.update(s1.id, { rollNo: "CO601", name: "Aarav Kulkarni", branch: "CO", marks: 91 });
  console.log("After Update:", updated);

  const fetched = dao.findById(s2.id);
  console.log("Find By ID:", fetched);

  const deleted = dao.deleteById(s2.id);
  console.log("Deleted ID 2:", deleted);
  console.log("Final Records:", dao.findAll());
  db.close();
}

main();
