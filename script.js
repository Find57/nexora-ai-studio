const menuBtn = document.getElementById("menuBtn");
const navigation = document.getElementById("navigation");

if (menuBtn && navigation) {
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
// NEXORA AI IMAGE GENERATOR

function generateDemo() {
  const prompt = document.getElementById("prompt");
  const style = document.getElementById("style");
  const ratio = document.getElementById("ratio");
  const result = document.getElementById("result");
  const description = document.getElementById("description");

  if (!prompt || !style || !ratio || !result || !description) {
    return;
  }

  if (!prompt.value.trim()) {
    alert("Please describe your image first.");
    return;
  }

  description.textContent =
    "Prompt: " + prompt.value +
    " | Style: " + style.value +
    " | Format: " + ratio.value;

  result.style.display = "block";
  result.scrollIntoView({ behavior: "smooth" });
}
