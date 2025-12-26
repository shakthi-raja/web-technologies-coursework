const fs = require("fs");

// Write;
fs.writeFile("example.txt", "Hello, this is a new file!", (err) => {
  if (err) throw err;
  console.log("File created successfully!");
});
