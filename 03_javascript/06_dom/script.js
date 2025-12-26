// DOM

// Get Elements
document.getElementById("id01").innerHTML = "Hello World....";
document.getElementById("id01").style.backgroundColor = "red";

document.getElementsByClassName("cls01")[1].innerHTML = "Hello form class";

document.getElementsByTagName("h1")[1].innerHTML = "Hello form tag";

var demo = document.getElementsByTagName("h2");
for (i = 0; i < demo.length; i++) {
  demo[i].style.backgroundColor = "aqua";
}

// Query selector
document.querySelector("p.p01").innerHTML = "Hello from query selector";

var demo1 = document.querySelectorAll("p.p02");
for (i = 0; i < demo1.length; i++) {
  demo1[i].style.backgroundColor = "yellow";
}

// Set Timeout
function func1() {
  document.getElementById("id02").innerHTML = "Regestered";
}
var t = setTimeout(func1, 1000);

// Set Interval
count = 0;
function func2() {
  document.getElementById("id03").innerHTML = count;
  count++;
  if (count == 20) {
    clearInterval(t);
  }
}
var t = setInterval(func2, 100);

// Advanced DOM Manipulation
function advancedDOM() {
  // Select first paragraph and change text color
  var p1 = document.querySelector("p");
  p1.style.color = "blue";

  // Select all list items with class 'g1' and convert text to uppercase
  var list = document.querySelectorAll("li.g1");
  for (var i = 0; i < list.length; i++) {
    list[i].innerText = list[i].innerText.toUpperCase();
  }

  // Create multiple new list items
  var item1 = document.createElement("li");
  item1.innerText = "AFLL";

  var item2 = document.createElement("li");
  item2.innerText = "MCSE";

  var item3 = document.createElement("li");
  item3.innerText = "EIE";

  var item4 = document.createElement("li");
  item4.innerText = "WT";

  // Select the first <ul>
  var ul = document.querySelector("ul");

  // Append new items
  ul.appendChild(item1); // Add AFLL at the end
  ul.insertBefore(item2, list[0]); // Insert MCSE before first 'g1' item
  ul.insertBefore(item3, ul.firstChild); // Insert EIE at the beginning

  // Delete and Replace
  list[0].remove();
  // ul.removeChild(list[0]);
  // ul.replaceChild(item4, ul.children[0]);
  list[1].parentNode.replaceChild(item4, ul.children[0]);
}

// Automatically run advancedDOM after page load
window.onload = function () {
  advancedDOM();
};
