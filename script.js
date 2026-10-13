function checkPassword() {
  const input = document.getElementById("passwordInput").value;
  const correct = "Anjali"; // your chosen password

  if (input === correct) {
    // Send email via EmailJS
    emailjs.send("service_rslfqppe", "template_izfmdg9", {  // replace template_xxxxx with your Template ID
      name: input,
      message: "Password entered correctly. Redirecting to message page."
    }).then(function(response) {
      console.log("Email sent successfully!", response.status, response.text);
    }, function(error) {
      console.log("Email failed...", error);
    });

    // Redirect to message page
    window.location.href = "message.html";
  } else {
    alert("Incorrect name. Try again.");
  }
}
