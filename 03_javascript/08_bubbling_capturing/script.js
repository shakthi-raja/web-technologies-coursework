divElements = document.querySelectorAll("div");

// Bubbling
for (var i = 0; i < divElements.length; i++) {
  divElements[i].addEventListener("click", func1, false);
}

// Capturing
for (var i = 0; i < divElements.length; i++) {
  divElements[i].addEventListener("click", func1, true);
}

// !Execution - capturing first, then bubbling by default

// Alert box
function func1() {
  alert(this.getAttribute("id") + " click event handled");
}
