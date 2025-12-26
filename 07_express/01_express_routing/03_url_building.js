const express = require("express");
const app = express();

const userId = 101;
const userURL = `/users/${userId}`;
console.log("Generated URL:", userURL);

// Dynamic link usage
app.get(userURL, (req, res) => {
  res.send(`This is user profile for ${userId}`);
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));

//http://localhost:3000/users/101
