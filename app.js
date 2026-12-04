const launchButton = document.querySelector("#launchButton");
const launchStatus = document.querySelector("#launchStatus");

launchButton.addEventListener("click", () => {
  launchStatus.textContent =
    "Runtime source is pinned. Build it locally, then connect its browser output here.";
  launchButton.textContent = "RUNTIME BUILD PENDING";
  launchButton.disabled = true;
  launchButton.setAttribute("aria-disabled", "true");
  launchButton.style.opacity = "0.7";
  launchButton.style.cursor = "not-allowed";
});
