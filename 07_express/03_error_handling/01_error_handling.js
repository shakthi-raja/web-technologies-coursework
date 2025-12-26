const express = require("express");
const app = express();

app.get("/", (req, res) => {
  // Intentionally throwing an error
  throw new Error("Something went wrong in my link!");
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));
