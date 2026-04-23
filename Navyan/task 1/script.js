function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({
    behavior: "smooth"
  });
}

// Dark mode
function toggleMode() {
  document.body.classList.toggle("dark");
}

// Scroll reveal animation
window.addEventListener("scroll", () => {
  document.querySelectorAll(".reveal").forEach(el => {
    let top = el.getBoundingClientRect().top;
    let height = window.innerHeight;

    if (top < height - 100) {
      el.classList.add("active");
    }
  });
});