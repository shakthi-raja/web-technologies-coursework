// Function
function add1(a, b) {
  return a + b;
}
var c = add1(3, 3);
console.log("Addition value is:", c);

// Arrow Function
var add2 = (a, b) => {
  return a + b;
};
c = add2(3, 3);
console.log("Addition value is:", c);

// Unnamed (anonymous) Function
var add3 = function (a, b) {
  return a + b;
};
c = add3(3, 3);
console.log("Addition value is:", c);

// Function reference example
// Function name can be assigned to another variable
function add(a, b) {
  return a + b;
}

var x = add(2, 5);
console.log(x);

var ref = add;
console.log(ref(5, 8)); // Calls add using ref

// Function reference overwritten with a new function
// Demonstrates variable-length arguments using rest parameter
ref = function (...args) {
  var sum = 0;
  for (var i in args) {
    sum = sum + args[i];
  }
  return sum;
};

console.log(ref(5, 8, 20, 30)); // Multiple arguments
