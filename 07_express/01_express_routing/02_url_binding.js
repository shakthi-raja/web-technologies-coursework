const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Welcome to Express Routing!");
});

app.get("/about", (req, res) => {
  res.send("This is the About Page");
});

app.get("/users/:id", (req, res) => {
  res.send(`User ID received: ${req.params.id}`);
});

// Multiple Parameters
app.get("/users/:userId/books/:bookId", (req, res) => {
  res.send(`User: ${req.params.userId}, Book: ${req.params.bookId}`);
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));
