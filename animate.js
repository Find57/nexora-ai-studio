
const imageUpload = document.getElementById("imageUpload");
const previewImage = document.getElementById("previewImage");
const imagePreview = document.getElementById("imagePreview");

const motionPrompt = document.getElementById("motionPrompt");
const motionStyle = document.getElementById("motionStyle");
const animateBtn = document.getElementById("animateBtn");
const animateStatus = document.getElementById("animateStatus");

const animatedResult = document.getElementById("animatedResult");

let selectedImage = null;

imagePreview.style.display = "none";
animatedResult.style.display = "none";

// Image upload and preview
imageUpload.addEventListener("change", () => {

  const file = imageUpload.files[0];

  if (!file) return;

  if (!file.type.startsWith("image/")) {
    animateStatus.textContent = "Please select a valid image.";
    return;
  }

  if (file.size > 10 * 1024 * 1024) {
    animateStatus.textContent = "Image must be smaller than 10 MB.";
    imageUpload.value = "";
    return;
  }

  selectedImage = file;

  const imageURL = URL.createObjectURL(file);

  previewImage.src = imageURL;
  imagePreview.style.display = "block";

  animateStatus.textContent = "Image uploaded successfully!";
});

// Animate image
animateBtn.addEventListener("click", async () => {

  const prompt = motionPrompt.value.trim();

  if (!selectedImage) {
    animateStatus.textContent = "Please upload an image first.";
    return;
  }

  if (!prompt) {
    animateStatus.textContent = "Please describe the motion.";
    motionPrompt.focus();
    return;
  }

  const animationSettings = {
    imageName: selectedImage.name,
    motionPrompt: prompt,
    motionStyle: motionStyle.value
  };

  console.log("Nexora Animation Request:", animationSettings);

  animateBtn.disabled = true;
  animateBtn.textContent = "Preparing...";

  animateStatus.textContent =
    "Your image is ready. AI animation API connection is required.";

  setTimeout(() => {
    animateBtn.disabled = false;
    animateBtn.textContent = "Animate My Image ✦";
  }, 1000);

});
