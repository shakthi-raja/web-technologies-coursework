const fs = require("fs");

// fs.readFile() - Asynchronous
fs.readFile("example.txt", "utf8", (err, data) => {
  if (err) throw err;
  console.log("File content:", data);
});

// fs.readFileSync() - Synchronous
//const data = fs.readFileSync('example.txt', 'utf8');
//console.log('Sync Read:', data);
