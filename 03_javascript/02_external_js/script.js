document.write("From external script<br><br>");

// Variable scope example
let flag = 10;
if (true) {
  flag = 20;
}
console.log(flag);

// JavaScript data types
let xNull = null; // null value
let yUndefined; // undefined
let zBoolean = true; // boolean
let aNumber = 10.22; // number
let bString = "john"; // string

// Type conversion using Number()
let num = Number("10.22");
console.log(num + " " + typeof num);

// Implicit type conversion
let num1 = "10.22" - 1;
console.log(num1 + " " + typeof num1);

// parseInt() examples
let num2 = parseInt("10.22");
console.log(num2 + " " + typeof num2);

// parseInt with different inputs
let num3 = parseInt(num);
let num4 = parseInt(num, 8);
console.log(num3 + " " + num4);

// Object creation
let person = new Object();
person.name = "SR";
person.age = 19;

// Loop through object properties
for (let key in person) {
  console.log(key + " => " + person[key]);
}

// Wrapper objects
let numObj = new Number("111");
let strObj = new String("10 days");
let dateObj = new Date(2010, 10, 20);

console.log(numObj);
console.log(dateObj);

// Invalid number object
let invalidNum = new Number("10 days");
console.log(invalidNum); // NaN

// Math.random() Returns a value between 0-1
//To get a number between a and b
// var rnd = a + Math.floor(Math.random() * b - a);
var rnd = 1 + Math.floor(Math.random() * 99);
console.log(rnd);

// Equality (==) vs Strict Equality (===)
console.log(1 == 1); // true
console.log(1 === 1); // true

console.log("hello" == "hello"); // true
console.log("hello" === "hello"); // true

console.log("1" == 1); // true (type coercion)
console.log("1" === 1); // false (different types)

console.log(0 == false); // true (type coercion)
console.log(0 === false); // false (different types)
