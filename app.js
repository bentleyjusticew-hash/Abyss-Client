const launchButton = document.querySelector("#launchButton");
const launchStatus = document.querySelector("#launchStatus");

launchButton.addEventListener("click", () => {
  launchStatus.textContent = "The Eaglercraft 26.3 runtime has not been connected yet.";
  launchButton.textContent = "RUNTIME NOT INSTALLED";
  launchButton.disabled = true;
  launchButton.setAttribute("aria-disabled", "true");
  launchButton.style.opacity = "0.7";
  launchButton.style.cursor = "not-allowed";
});