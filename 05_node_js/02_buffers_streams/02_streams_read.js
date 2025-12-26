const fs = require("fs");

let data1 = "";

const readStream = fs.createReadStream("file_01.txt");
readStream.setEncoding("utf-8");

readStream.on("data", (chunk) => {
  data1 += chunk;
});

readStream.on("end", () => {
  console.log("Contents in file_01.txt:\n", data1);
});

readStream.on("error", (err) => {
  console.log("Read error:", err.stack);
});
