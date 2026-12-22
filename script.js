
// =================================
// NEXORA AI STUDIO - MAIN SCRIPT
// =================================

document.addEventListener("DOMContentLoaded", () => {

  const menuBtn = document.getElementById("menuBtn");
  const navigation = document.getElementById("navigation");

  // Mobile Navigation
  if (menuBtn && navigation) {

    menuBtn.setAttribute("aria-expanded", "false");

    menuBtn.addEventListener("click", () => {

      navigation.classList.toggle("active");

      const isOpen = navigation.classList.contains("active");

      menuBtn.setAttribute("aria-expanded", String(isOpen));
      menuBtn.textContent = isOpen ? "✕" : "☰";

    });

    navigation.querySelectorAll("a").forEach((link) => {

      link.addEventListener("click", () => {

        navigation.classList.remove("active");
        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.textContent = "☰";

      });

    });

  }

});
