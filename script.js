// Get the button element
const alertButton = document.getElementById('alertButton');

// Add a click event listener to the button
alertButton.addEventListener('click', function() {
    alert('Hello! Thanks you very much for clicking the button! 🎉');
});
document.querySelector("form").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Form submitted successfully!");
});