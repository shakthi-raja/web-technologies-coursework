var express = require("express");
var app = express();

app.use((req, res, next) => {
  console.log("First MW Function");
  next();
});
app.use("/", (req, res, next) => {
  console.log("Route MW Function 1");
  next();
});
app.use("/", (req, res, next) => {
  console.log("Route MW Function 2");
  next();
});
app.get("/", (req, res, next) => {
  console.log("Route Function");
  res.send("Welcome to my page!!!");
  next();
});
app.use("/", (req, res, next) => {
  console.log("Route MW Function 3");
  next();
});
app.use((req, res) => {
  console.log("Last MW Function");
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));
