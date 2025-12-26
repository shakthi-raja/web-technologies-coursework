function func1() {
  document.getElementsByTagName("button")[1].innerHTML = "Clicked";
  document.getElementsByTagName("button")[1].style.backgroundColor = "red";
}

function func2() {
  document.getElementsByTagName("button")[2].innerHTML = "Done........";
  document.getElementsByTagName("button")[2].style.backgroundColor =
    "lightgreen";
}

function func3() {
  document.getElementsByTagName("button")[2].innerHTML = "Mouse over";
  document.getElementsByTagName("button")[2].style.backgroundColor =
    "lightblue";
}

// Event Listner
document.getElementsByTagName("button")[3].addEventListener("click", func4);

function func4() {
  document.getElementsByTagName("body")[0].style.backgroundColor = "teal";
}
