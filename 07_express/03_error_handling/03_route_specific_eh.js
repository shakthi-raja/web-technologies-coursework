var express = require("express");
var app = express();

app.get("/student/:id", (req, res, next) => {
  if (req.params.id.indexOf("2000") != -1) {
    var err = new Error("Something went Wrong!!!");
    next(err);
  } else {
    res.send("Everything is fine with " + req.params.id);
    next();
  }
  app.use("/student", (req, res) => {
    console.log("I am Fine");
  });
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));
