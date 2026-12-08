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
  if (side) side.classList.add("open");
}
function closemenu() {
  if (side) side.classList.remove("open");
}

// Close the menu after tapping a link
document.querySelectorAll("#sidemenu a").forEach(function (link) {
  link.addEventListener("click", closemenu);
});

// Process to collect data from users
// This function is to send the data to the Google Sheet using Google Apps Script
const scriptURL =
  "https://script.google.com/macros/s/AKfycbzNh86LdbxOk3nSWbG-WSPpA4quTmMSggXHdkr0vqHgKd71xuXZpL5L_owTO4XvTh-7AA/exec";
const form = document.forms["submit-to-google-sheet"];
const msg = document.getElementById("Msg");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  fetch(scriptURL, { method: "POST", body: new FormData(form) })
    .then((response) => {
      msg.innerHTML = "Message Sent Successfully"
      setTimeout(function(){
        msg.innerHTML = ""
      },5000)
      form.reset()
    })
    .catch((error) => console.error("Error!", error.message));
});