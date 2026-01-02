const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

const users = [
  { id: 1, name: "Ali", role: "Developer" },
  { id: 2, name: "Sara", role: "Designer" },
  { id: 3, name: "Ahmed", role: "Tester" }
];

app.get("/api/users", (req, res) => {
  res.json(users);
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
