// Function to dynamically calculate calories burned
function updateCalories() {
  const workoutType = document.getElementById("workoutType").value;
  const duration = parseInt(document.getElementById("duration").value) || 0; // Default to 0 if input is empty
  const caloriesElement = document.getElementById("calories");

  // Define calorie burn rates per minute for each workout type
  const calorieRates = {
    "Cardio": 8, // e.g., burns 8 calories per minute
    "Strength Training": 6,
    "Yoga": 4,
    "HIIT": 10
  };

  const calories = duration * (calorieRates[workoutType] || 0); // Calculate total calories burned
  caloriesElement.textContent = calories.toFixed(0); // Display rounded value
}

// Function to handle form submission
document.getElementById("scheduleForm").addEventListener("submit", function (e) {
  e.preventDefault(); // Prevent form from refreshing the page

  // Show the success notification
  const notification = document.getElementById("scheduleMessage");
  notification.style.display = "block";

  // Hide the notification after 3 seconds
  setTimeout(() => {
    notification.style.display = "none";
  }, 3000);

  // Reset the form fields
  this.reset();

  // Reset the calories display
  document.getElementById("calories").textContent = "0";
});
