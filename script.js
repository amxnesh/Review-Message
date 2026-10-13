function checkPassword() {
  const input = document.getElementById("passwordInput").value;
  const correct = "Anjali"; // change this to your chosen password
  if (input === correct) {
    window.location.href = "message.html";
  } else {
    alert("Incorrect name. Try again.");
  }
}
