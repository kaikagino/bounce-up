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
});// VARIABLE:
// Stores the player's current resilience score (starts at 50)
let resilience = 50;

// FUNCTION:
// Updates the Resilience Meter bar, number, and level label on screen
function updateResilienceDisplay() {
  // Keep resilience between 0 and 100
  if (resilience > 100) resilience = 100;
  if (resilience < 0) resilience = 0;

  // Update the text and bar width
  document.getElementById("resilienceValue").textContent = resilience;
  document.getElementById("meterFill").style.width = resilience + "%";

  // Determine the Resilience Level based on the current score
  let levelText = "Steady";
  if (resilience >= 80) {
    levelText = "Unstoppable (Boosters Active!)";
  } else if (resilience >= 40) {
    levelText = "Steady";
  } else if (resilience > 0) {
    levelText = "Low (Take a Breath!)";
  } else {
    levelText = "Overwhelmed";
  }

  document.getElementById("resilienceLevel").textContent = levelText;
}

// Run once when the game loads so the meter matches the starting score
updateResilienceDisplay();