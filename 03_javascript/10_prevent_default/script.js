// Select form and inputs
const form = document.querySelector("form");
const fname = document.getElementById("fname");
const lname = document.getElementById("lname");
const para = document.querySelector("p");

// Prevent form submission if inputs are empty
form.onsubmit = function (e) {
  if (fname.value === "" || lname.value === "") {
    e.preventDefault(); // Stop default form submission
    alert("You need to fill in both names!");
    para.textContent = "You need to fill in both names!";
  }
};
