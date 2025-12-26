function sendData(event) {
  // Stop form from refreshing the page
  event.preventDefault();

  // Collect data from the form
  const userData = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
  };

  // Send POST request using Axios
  axios
    .post("https://jsonplaceholder.typicode.com/posts", userData)
    .then(function (response) {
      document.getElementById("result").innerText =
        "Data sent successfully! ID: " + response.data.id;
    })
    .catch(function (error) {
      document.getElementById("result").innerText = "Error: " + error;
    });
}
