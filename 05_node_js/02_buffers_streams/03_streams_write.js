const fs = require("fs");

let data1 =
  "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Suscipit, possimus!";

const writeStream = fs.createWriteStream("file_02.txt");
writeStream.write(data1);
writeStream.end();

writeStream.on("finish", () => {
  console.log("Data written to file_02.txt successfully");
});

writeStream.on("error", (err) => {
  console.log("Write error:", err.stack);
});
