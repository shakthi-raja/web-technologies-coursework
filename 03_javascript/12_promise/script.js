function func1(some) {
  document.getElementById("result").innerHTML = some;
}

var porm1 = new Promise(function (resolve, reject) {
  var x = 0;
  if (x == 0) {
    resolve("Ok correct --> from resolve");
  } else {
    reject("No wrong --> from reject");
  }
});

porm1
  .then(function (value) {
    func1(value);
  })
  .catch(function (error) {
    func1(error);
  });

// ! There can be multiple .then
// ! .catch is not mandatory
