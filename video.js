const generateVideo = document.getElementById("generateVideo");
const scriptInput = document.getElementById("script");
const videoStyle = document.getElementById("videoStyle");
const duration = document.getElementById("duration");
const format = document.getElementById("format");
const videoStatus = document.getElementById("videoStatus");

const videoResult = document.getElementById("videoResult");
const generatedVideo = document.getElementById("generatedVideo");
const downloadVideo = document.getElementById("downloadVideo");

videoResult.style.display = "none";

generateVideo.addEventListener("click", async () => {

  const script = scriptInput.value.trim();

  if (!script) {
    videoStatus.textContent = "Please enter your video script first.";
    scriptInput.focus();
    return;
  }

  const videoSettings = {
    script: script,
    style: videoStyle.value,
    duration: duration.value,
    format: format.value
  };

  console.log("Nexora AI Video Request:", videoSettings);

  videoStatus.textContent =
    "Your video settings are ready. AI video API connection is required.";

  generateVideo.disabled = true;
  generateVideo.textContent = "Preparing...";

  setTimeout(() => {
    generateVideo.disabled = false;
    generateVideo.textContent = "Generate AI Video ✦";
  }, 1000);

});
