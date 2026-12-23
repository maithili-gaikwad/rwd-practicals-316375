# Practical 02: Create, Read and Parse JSON and XML Student Data

- **Course:** RESTful Web Designing and Internet Data Exchange (316375)
- **Course Outcome:** CO1 — Identify REST architecture, web services and HTTP methods
- **LLO 2.1:** Create and parse JSON/XML data for REST API data exchange

## 1. Aim
Create student datasets in both JSON (`students.json`) and XML (`students.xml`), read and parse both formats in Node.js, verify equivalence, and compute summary statistics.

---

## 2. Files
- `students.json` — Student records stored in JSON format.
- `students.xml` — Equivalent student records stored in XML format.
- `parse_data.js` — Reads both files, parses records into objects, prints tabular summaries, and converts records back into XML.

---

## 3. Run Program
```bash
node parse_data.js
```

### Sample Output
- Total Students: `4`
- Average Marks: `86.00`
- Top Scorer: `Sneha Patil (92)`
- JSON and XML datasets identical: `true`

---

## 4. Conclusion
Both JSON and XML represent structured student data for platform-independent exchange, with JSON offering compact syntax and native JavaScript parsing while XML provides explicit hierarchical tags.
