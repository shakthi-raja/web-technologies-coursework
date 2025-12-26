const fs = require("fs");

// Write;
fs.writeFile("example.txt", "Hello, this is a new file!", (err) => {
  if (err) throw err;
  console.log("File created successfully!");
});

// Read;
fs.readFile("example.txt", "utf8", (err, data) => {
  if (err) throw err;
  console.log("File content:", data);
});

// fs.readFileSync() - Synchronous
//const data = fs.readFileSync('example.txt', 'utf8');
//console.log('Sync Read:', data);

// Append;
fs.appendFile("example.txt", "Appended text!", (err) => {
  if (err) throw err;
  console.log("File appended successfully!");
});

// Rename;
fs.rename("example.txt", "example_new.txt", (err) => {
  if (err) throw err;
  console.log("File renamed successfully!");
});

// Delete;
fs.unlink("example_new.txt", (err) => {
  if (err) throw err;
  console.log("File deleted successfully!");
});
