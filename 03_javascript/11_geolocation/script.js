document.getElementById("get_location_btn").addEventListener("click", func1);

function func1() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(showPosition);
  } else {
    display_location.innerHTML("Geolocation not found");
  }
}

function showPosition(position) {
  display_location.innerHTML =
    "Latitude: " +
    position.coords.latitude +
    "<br>Longitude: " +
    position.coords.longitude;
}
