// Bubbling example
document.getElementById("myP1").addEventListener(
  "click",
  function (event) {
    alert("You clicked the white element!");
    console.log(
      event.eventPhase + " " + event.target.id + " " + event.currentTarget.id,
    );
    // event.stopPropagation();
  },
  false,
);

document.getElementById("myDiv1").addEventListener(
  "click",
  function (event) {
    alert("You clicked the orange element!");
    console.log(
      event.eventPhase + " " + event.target.id + " " + event.currentTarget.id,
    );
  },
  false,
);

// Capturing example
document.getElementById("myP2").addEventListener(
  "click",
  function (event) {
    alert("You clicked the white element!");
    console.log(
      event.eventPhase + " " + event.target.id + " " + event.currentTarget.id,
    );
  },
  true,
);

document.getElementById("myDiv2").addEventListener(
  "click",
  function (event) {
    alert("You clicked the orange element!");
    console.log(
      event.eventPhase + " " + event.target.id + " " + event.currentTarget.id,
    );
    // event.stopPropagation();
  },
  true,
);
