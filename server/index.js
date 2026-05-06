const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

const data = Array.from({ length: 1000 }).map((_, i) => ({
  id: i,
  name: ["Amoxicillin", "Panadol Extra", "Insulin Glargine", "Metformin"][i % 4],
  generic: "Generic " + i,
  dosage: ["500mg", "850mg", "100 IU/mL"][i % 3],
  company: ["Pfizer", "GSK", "Novartis"][i % 3],
  inventory: Math.floor(Math.random() * 1000),
  demand: Math.floor(Math.random() * 500),
  sold: Math.floor(Math.random() * 400),
  replacements: Math.floor(Math.random() * 50),
}));

app.get("/inventory", (req, res) => {
  const { startRow, endRow, sortField, sortOrder, search } = req.query;

  let rows = [...data];

  if (search) {
    rows = rows.filter((r) =>
      r.name.toLowerCase().includes(search.toLowerCase())
    );
  }

  if (sortField) {
    rows.sort((a, b) => {
      if (sortOrder === "asc") return a[sortField] > b[sortField] ? 1 : -1;
      return a[sortField] < b[sortField] ? 1 : -1;
    });
  }

  const result = rows.slice(Number(startRow), Number(endRow));

  res.json({ rows: result, total: rows.length });
});

app.listen(5000, () => console.log("Server running on port 5000"));