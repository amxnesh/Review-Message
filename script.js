function checkPassword() {
  const input = document.getElementById("passwordInput").value;
  const correct = "Anjali";
  if (input === correct) {
    document.getElementById("message").classList.remove("hidden");
    // notification code will be added here later
  } else {
    alert("Incorrect name. Try again.");
  }
}
