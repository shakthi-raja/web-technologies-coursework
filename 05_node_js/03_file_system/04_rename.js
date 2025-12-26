const fs = require("fs");

// Rename;
fs.rename("example.txt", "example_new.txt", (err) => {
  if (err) throw err;
  console.log("File renamed successfully!");
});
