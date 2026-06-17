emailjs.init({
  publicKey: "EvoDxWeSClnKKioWP"
});

const bookingForm = document.querySelector("#bookingForm");

bookingForm.addEventListener("submit", function(event) {
  event.preventDefault();

  emailjs.sendForm("service_1ovu5tg", "template-fygzdjp", "#bookingForm")
    .then(function() {
      alert("Thank you! Your appointment request has been sent.");
      bookingForm.reset();
    })
    .catch(function(error) {
      alert("Something went wrong. Please try again.");
      console.log("EmailJS Error:", error);
    });
});

const darkModeBtn = document.querySelector("#darkModeBtn");

darkModeBtn.addEventListener("click", function() {
  document.body.classList.toggle("dark-mode");

  if (document.body.classList.contains("dark-mode")) {
    darkModeBtn.textContent = "Light Mode";
  } else {
    darkModeBtn.textContent = "Dark Mode";
  }
});

const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

hamburger.addEventListener("click", function() {
  navLinks.classList.toggle("active");
});