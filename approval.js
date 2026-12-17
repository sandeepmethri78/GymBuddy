// Function to handle approval button click
function approvePlan(button) {
  // Get the row containing the button
  const row = button.closest("tr");

  // Get the user's operating system
  const osName = getOperatingSystem();

  // Show the approval notification
  const approvalMessage = document.getElementById("approvalMessage");
  document.getElementById("osName").textContent = osName;
  approvalMessage.style.display = "block";

  // Hide the notification after 3 seconds
  setTimeout(() => {
    approvalMessage.style.display = "none";
  }, 3000);

  // Remove the row from the table
  row.remove();
}

// Function to detect the user's operating system
function getOperatingSystem() {
  const platform = window.navigator.platform.toLowerCase();
  if (platform.includes("win")) return "Windows";
  if (platform.includes("mac")) return "macOS";
  if (platform.includes("linux")) return "Linux";
  return "Unknown OS";
}
