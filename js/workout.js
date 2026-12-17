// Function to handle form submission
document.getElementById("createPlanForm").addEventListener("submit", function (e) {
  e.preventDefault(); // Prevent form from refreshing the page

  // Show the success notification
  const notification = document.getElementById("createPlanMessage");
  notification.style.display = "block";

  // Hide the notification after 3 seconds
  setTimeout(() => {
    notification.style.display = "none";
  }, 3000);

  // Reset the form fields
  this.reset();
});

// Optional: Update calories dynamically (if required)
function updateCalories() {
  const duration = parseInt(document.getElementById("duration").value) || 0;
  const calorieRates = {
    Cardio: 8,
    "Strength Training": 6,
    Yoga: 4,
    HIIT: 10,
  };

  const workoutType = document.getElementById("difficulty").value;
  const calories = duration * (calorieRates[workoutType] || 0);
  document.getElementById("calories").textContent = calories.toFixed(0);
}
