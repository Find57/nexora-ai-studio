const generateBtn = document.getElementById("generateBtn");
const promptInput = document.getElementById("prompt");
const styleInput = document.getElementById("style");
const ratioInput = document.getElementById("ratio");
const statusText = document.getElementById("status");
const result = document.getElementById("result");
const generatedImage = document.getElementById("generatedImage");
const downloadBtn = document.getElementById("downloadBtn");

result.style.display = "none";

generateBtn.addEventListener("click", async () => {
  const prompt = promptInput.value.trim();

  if (!prompt) {
    statusText.textContent = "Please describe your image first.";
    promptInput.focus();
    return;
  }

  statusText.textContent =
    "Your prompt is ready. AI service connection is required.";

  generateBtn.disabled = true;
  generateBtn.textContent = "Preparing...";

  const settings = {
    prompt: prompt,
    style: styleInput.value,
    ratio: ratioInput.value
  };

  console.log("Nexora AI Image Request:", settings);

  generateBtn.disabled = false;
  generateBtn.textContent = "Generate Image ✦";
});
