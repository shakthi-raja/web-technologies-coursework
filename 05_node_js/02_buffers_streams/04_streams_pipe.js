const fs = require("fs");

const readStream = fs.createReadStream("file_01.txt");
const writeStream = fs.createWriteStream("file_03.txt");

readStream.pipe(writeStream);

writeStream.on("finish", () => {
  console.log("Piping completed. Data copied from file_01.txt to file_03.txt");
});

writeStream.on("error", (err) => {
  console.log("Pipe write error:", err.stack);
});

readStream.on("error", (err) => {
  console.log("Pipe read error:", err.stack);
});
