const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Welcome to Express Routing!");
});

app.get("/search", (req, res) => {
  const query = req.query.q;
  res.send(`You searched for: ${query}`);
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));

//http://localhost:3000/search?q=express
