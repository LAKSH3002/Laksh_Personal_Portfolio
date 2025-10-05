var tablinks = document.getElementsByClassName("tab-links");
var tabcontents = document.getElementsByClassName("tab-contents");

var tablink;
var tabcontent;

// Function to open a specific tab when chosen
function opentab(tabname) {
  for (tablink of tablinks) {
    tablink.classList.remove("active-link");
  }
  for (tabcontent of tabcontents) {
    tabcontent.classList.remove("active-tab");
  }
  event.currentTarget.classList.add("active-link");
  document.getElementById(tabname).classList.add("active-tab");
}

// This function is to open and close menu of navbar
var side = document.getElementById("sidemenu");
function openmenu() {
  if (side) side.style.left = "0px";
}
function closemenu() {
  if (side) side.style.left = "-200px";
}

// Process to collect data from users
const scriptURL =
  "https://script.google.com/macros/s/AKfycbwy1ZmpLyIrUuRmb65ArJR2H33m8hhd4thhXfLZeiLS6PUhDb8tFrBUfxeHbUjP1rO3_g/exec";
const form = document.forms["submit-to-google-sheet"];
const msg = document.getElementById("Msg");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  fetch(scriptURL, { method: "POST", body: new FormData(form) })
    .then((response) => {
      msg.innerHTML = "Message submitted successfully";
      setTimeout(function () {
        msg.innerHTML = "";
      }, 5000);
      form.reset();
    })
    .catch((error) => console.error("Error!", error.message));
});
