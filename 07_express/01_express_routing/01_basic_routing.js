const express = require("express");
const app = express();

// Basic GET Route
app.get("/", (req, res) => {
  res.send("Welcome to Express Routing!");
});

// About Page Route
app.get("/about", (req, res) => {
  res.send("This is the About Page");
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));
