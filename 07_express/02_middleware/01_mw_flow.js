const express = require("express");
const app = express();

app.use((req, res, next) => {
  console.log("Start");
  next();
});

app.get("/", (req, res, next) => {
  console.log("Processing route...");
  res.send("Middle - Home Page");
  next(); // This will trigger the next app.use()
});

app.use((req, res) => {
  console.log("End");
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));
