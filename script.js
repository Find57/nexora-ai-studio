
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

  // =================================
  // LANGUAGE SELECTION SYSTEM
  // =================================

  const languageOverlay = document.getElementById("languageOverlay");
  const languageButtons = document.querySelectorAll(".language-option");

  const savedLanguage = localStorage.getItem("nexoraLanguage");

  // Restore previously selected language
  if (savedLanguage) {

    document.documentElement.lang = savedLanguage;

    if (languageOverlay) {
      languageOverlay.style.display = "none";
    }

  } else {

    document.documentElement.lang = "en";

  }

  // Save selected language
  languageButtons.forEach((button) => {

    button.addEventListener("click", () => {

      const selectedLanguage = button.dataset.language;

      localStorage.setItem("nexoraLanguage", selectedLanguage);

      document.documentElement.lang = selectedLanguage;

      if (languageOverlay) {
        languageOverlay.style.opacity = "0";
        languageOverlay.style.transition = "opacity 0.3s ease";

        setTimeout(() => {
          languageOverlay.style.display = "none";
        }, 300);
      }

    });

  });

});
