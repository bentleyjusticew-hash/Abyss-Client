const launchButton = document.querySelector("#launchButton");
const launchStatus = document.querySelector("#launchStatus");
const runtimeFile = document.querySelector("#runtimeFile");
const runtimeState = document.querySelector("#runtimeState");
const launchState = document.querySelector("#launchState");
const runtimeUrl = "./runtime/build/eaglercraft-26.2.html";
let selectedRuntimeUrl = null;

function openRuntime(url) {
  const frame = document.createElement("iframe");
  frame.title = "Abyss Client — original Eaglercraft 26.2";
  frame.src = url;
  frame.allow = "fullscreen; autoplay; gamepad";
  frame.referrerPolicy = "no-referrer";
  frame.style.cssText = "position:fixed;inset:0;width:100vw;height:100vh;border:0;z-index:9999;background:#09090d";
  const closeButton = document.createElement("button");
  closeButton.type = "button";
  closeButton.textContent = "CLOSE ABYSS";
  closeButton.setAttribute("aria-label", "Close Abyss Client");
  closeButton.style.cssText = "position:fixed;top:12px;right:12px;z-index:10000;padding:10px 14px;border:1px solid #e12b3f;background:#09090d;color:white;font:700 11px sans-serif;cursor:pointer";
  closeButton.addEventListener("click", () => {
    frame.remove();
    closeButton.remove();
    launchButton.disabled = false;
    launchStatus.textContent = "Abyss Client closed.";
  });
  document.body.append(frame, closeButton);
  launchStatus.textContent = "Opening original Eaglercraft 26.2…";
  launchButton.disabled = false;
  launchState.textContent = "OPENED";
  launchState.className = "ready";
}

runtimeFile.addEventListener("change", () => {
  const file = runtimeFile.files && runtimeFile.files[0];
  if (!file) return;
  if (!file.name.toLowerCase().endsWith(".html") && file.type !== "text/html") {
    launchStatus.textContent = "Choose the extracted standalone .html file, not the ZIP.";
    runtimeFile.value = "";
    return;
  }
  if (selectedRuntimeUrl) URL.revokeObjectURL(selectedRuntimeUrl);
  selectedRuntimeUrl = URL.createObjectURL(file);
  runtimeState.textContent = "LOADED";
  runtimeState.className = "ready";
  launchStatus.textContent = file.name + " loaded. Press Launch Client.";
});

launchButton.addEventListener("click", async () => {
  launchButton.disabled = true;
  launchStatus.textContent = "Checking for the original Eaglercraft 26.2 build…";
  if (selectedRuntimeUrl) {
    openRuntime(selectedRuntimeUrl);
    return;
  }
  try {
    const response = await fetch(runtimeUrl, { method: "HEAD", cache: "no-store" });
    if (!response.ok) throw new Error("Runtime not found");
    runtimeState.textContent = "FOUND";
    runtimeState.className = "ready";
    openRuntime(runtimeUrl);
  } catch {
    launchStatus.textContent = "Runtime not installed. Download the original 26.2 ZIP, extract its HTML file, then use LOAD 26.2 HTML.";
    launchButton.disabled = false;
    runtimeState.textContent = "NOT LOADED";
    runtimeState.className = "pending";
  }
});
