const fs = require("fs");

// Delete;
fs.unlink("example_new.txt", (err) => {
  if (err) throw err;
  console.log("File deleted successfully!");
});
