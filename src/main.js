// Toggle mobile menu
const menuBtn = document.getElementById("menu-btn");
const mobileMenu = document.getElementById("mobile-menu");
const bars = menuBtn.querySelectorAll(".bar");

menuBtn.addEventListener("click", () => {
  // Animate burger to X
  bars[0].classList.toggle("rotate-45");
  bars[0].classList.toggle("translate-y-2");
  bars[1].classList.toggle("opacity-0");
  bars[2].classList.toggle("-rotate-45");
  bars[2].classList.toggle("-translate-y-2");

  // Animate dropdown
  if (mobileMenu.classList.contains("max-h-0")) {
    mobileMenu.classList.remove("max-h-0");
    mobileMenu.classList.add("max-h-screen", "py-6");
  } else {
    mobileMenu.classList.add("max-h-0");
    mobileMenu.classList.remove("max-h-screen", "py-6");
  }
});