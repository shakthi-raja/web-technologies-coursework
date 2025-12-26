// customError.js
const express = require("express");
const app = express();

app.get("/", (req, res, next) => {
  // Simulate a problem
  const err = new Error("Custom error occurred!");
  next(err); // Passes control to error-handling middleware
});

// Custom error-handling middleware (must be at the end)
app.use((err, req, res, next) => {
  res.status(500).send("Custom Error Handler: " + err.message);
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));
