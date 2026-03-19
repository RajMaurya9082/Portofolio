// 🌙 DARK MODE TOGGLE
function toggleMode() {
  document.body.classList.toggle("dark");

  // Change icon (moon ↔ sun)
  const btn = document.querySelector(".nav-buttons button");
  if (document.body.classList.contains("dark")) {
    btn.innerHTML = "☀️";
  } else {
    btn.innerHTML = "🌙";
  }
}

// ✨ PARTICLES BACKGROUND (runs after page loads)
window.onload = function () {
  if (typeof particlesJS !== "undefined") {
    particlesJS("particles-js", {
      particles: {
        number: { value: 80 },
        size: { value: 3 },
        move: { speed: 2 },
        line_linked: { enable: true }
      }
    });
  }
};

// 🎯 CLICK EFFECT (small ripple-like scale)
document.addEventListener("click", function (e) {
  const target = e.target;

  if (target.tagName === "BUTTON" || target.tagName === "A") {
    target.style.transform = "scale(0.9)";

    setTimeout(() => {
      target.style.transform = "";
    }, 150);
  }
});