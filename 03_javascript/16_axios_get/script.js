document.getElementById("get_data_btn").addEventListener("click", getData);

function getData() {
  // Making a GET request using Axios
  axios
    .get("https://jsonplaceholder.typicode.com/posts/1")
    .then(function (response) {
      // Display the response on the page
      document.getElementById("result").innerText =
        "Title: " + response.data.title;
    })
    .catch(function (error) {
      document.getElementById("result").innerText = "Error: " + error;
    });
}
