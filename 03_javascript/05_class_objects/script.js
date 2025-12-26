// JavaScript Class

// ECMAScript 2015 (ES6)

class item {
  constructor(name, price) {
    this.iname = name;
    this.iprice = price;
  }
  show() {
    console.log("iname: " + this.iname + " iprice: " + this.iprice);
  }
}

let i1 = new item("RTX 5090", "Rs 350000");
i1.show();

// Objects

// Object Literal
var emp = {
  name: "Shakthi Raja",
  college: "PESU",
  disp_fn: function () {
    console.log(this.name + ": " + this.college);
  },
};
emp.disp_fn();

// Object Constructors
function obj1(fname, lname) {
  this.firstname = fname;
  this.lastname = lname;
  this.show = function () {
    console.log(this.firstname + " " + this.lastname);
  };
}
var s1 = new obj1("Shakthi", "Raja");
s1.show();

// Prototype
function obj2(fname, lname) {
  this.firstname = fname;
  this.lastname = lname;
  // this.show = function () {
  //   console.log(this.firstname + " " + this.lastname);
  // };
}
var s2 = new obj2("Shakthi", "Raja");

obj2.prototype.show = function () {
  console.log(this.firstname + " " + this.lastname);
};
s2.show();
