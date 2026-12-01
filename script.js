// VARIABLES:
// Connect to the HTML button and instructions box
const instructionsBtn = document.getElementById("instructionsBtn");
const closeInstructionsBtn = document.getElementById("closeInstructionsBtn");
const instructionsBox = document.getElementById("instructionsBox");

// EVENT:
// Hides the instructions box when "Got It!" is clicked
closeInstructionsBtn.addEventListener("click", function() {
  instructionsBox.style.display = "none";
});

// EVENT:
// Shows the instructions box again when "How to Play" is clicked
instructionsBtn.addEventListener("click", function() {
  instructionsBox.style.display = "block";
});