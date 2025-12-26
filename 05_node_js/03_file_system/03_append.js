const fs = require("fs");

// Append;
fs.appendFile("example.txt", "Appended text!", (err) => {
  if (err) throw err;
  console.log("File appended successfully!");
});
