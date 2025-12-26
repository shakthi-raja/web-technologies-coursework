// Array
var fruits = ["apple", "mango", "orange", "cherry", "banana"];
console.log(fruits);

fruits.push("grapes");
console.log(fruits);

fruits.pop();
console.log(fruits);

fruits.sort();
console.log(fruits);

fruits.shift();
console.log(fruits);

fruits.unshift("apple");
console.log(fruits);

var fruits2 = ["apple", "mango", "orange", "cherry", "banana"];

var fruits3 = fruits.concat(fruits2);
console.log(fruits3);

console.log(fruits3.length);
fruits3.length = 2;
console.log(fruits3);

// Sort Examples

// Original array
var arr = [1, 11, 22, 3, 4, 37, 6];
console.log("Original array:", arr);

// Default sort (no comparator)
// Sorts elements as strings (lexicographical)
console.log("Default sort (lexicographical):", arr.sort()); // [1, 11, 22, 3, 37, 4, 6]

// Reset array
arr = [1, 11, 22, 3, 4, 37, 6];

// Ascending sort using comparator function
function asc(a, b) {
  if (a > b) return 1; // a comes after b
  if (a < b) return -1; // a comes before b
  return 0; // a and b are equal
}
console.log("Ascending sort (numerical):", arr.sort(asc)); // [1, 3, 4, 6, 11, 22, 37]

// Ascending/Descending Sort with Logging
var arr2 = [1, 11, 22, 2, 23, 5];

// Ascending with logging to show comparisons
function ascLog(a, b) {
  console.log("Comparing:", a, b);
  return a - b; // negative -> a before b, positive -> a after b
}

// Descending sort
function desc(a, b) {
  return b - a;
}

console.log("Descending sort:", arr2.sort(desc)); // [23, 22, 11, 5, 2, 1]
console.log("Ascending sort with logging:", arr2.sort(ascLog)); // [1, 2, 5, 11, 22, 23]

// For Loop Example
const cars = ["Tata", "Toyota", "Honda", "Ford", "Fiat", "Audi"];
console.log("For Loop over cars:");
for (let i = 0; i < cars.length; i++) {
  console.log(cars[i]);
}
