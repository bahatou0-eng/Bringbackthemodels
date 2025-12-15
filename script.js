document.getElementById("ContactForm").onsubmit = function(event) {
  event.preventDefault();

  document.getElementById("Confirmation").textContent =
    "Thank you! Your message has been submitted.";
};
