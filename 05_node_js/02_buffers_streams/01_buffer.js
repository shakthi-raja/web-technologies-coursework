// Creating Buffers
const buffer1 = Buffer.alloc(10);
console.log(buffer1);

const buffer2 = Buffer.alloc(10, "PESU");
console.log(buffer2);
console.log(buffer2.toString());

// Writing to Buffers
const buffer3 = Buffer.alloc(10);
buffer3.write("PESU");
console.log(buffer3);
console.log(buffer3.toString());

// Reading from Buffers
const buffer4 = Buffer.from("hello, Node.js!");
console.log(buffer4);
console.log(buffer4.toString());
console.log(buffer4.toString("utf8", 7, 11)); // specify encoding standard when reading from buffer

// Concatenate Buffers
const buffer5 = Buffer.from("Hello, ");
const buffer6 = Buffer.from("Node.js!");

const combined = Buffer.concat([buffer5, buffer6]);
console.log(combined);
console.log(combined.toString());

// Copy Buffer
const source = Buffer.from("Hello, World!");
const target = Buffer.alloc(source.length);

source.copy(target);
console.log(target);
console.log(target.toString());

// Compare Buffers
const buffer7 = Buffer.from("ABC");
const buffer8 = Buffer.from("BCD");
const buffer9 = Buffer.from("ABC");

console.log(buffer7);
console.log(buffer8);
console.log(buffer9);

console.log(Buffer.compare(buffer7, buffer8));
console.log(Buffer.compare(buffer8, buffer7));
console.log(Buffer.compare(buffer7, buffer9));
