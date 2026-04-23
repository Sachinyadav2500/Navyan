console.log("Landing Page Loaded");

// Simple scroll animation
window.addEventListener("scroll", () => {
  document.querySelectorAll(".card").forEach(card => {
    let position = card.getBoundingClientRect().top;
    let screenHeight = window.innerHeight;

    if (position < screenHeight - 50) {
      card.style.opacity = 1;
      card.style.transform = "translateY(0)";
    }
  });
});

function login() {
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;
  let error = document.getElementById("error");

  if (email === "" || password === "") {
    error.innerText = "All fields are required!";
    return;
  }

  // Dummy credentials
  if (email === "admin@gmail.com" && password === "1234") {
    alert("Login Successful!");
    window.location.href = "index.html";
  } else {
    error.innerText = "Invalid Email or Password";
  }
}