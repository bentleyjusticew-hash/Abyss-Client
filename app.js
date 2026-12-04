const launchButton = document.querySelector("#launchButton");
const launchStatus = document.querySelector("#launchStatus");

const runtimeUrl = "./runtime/build/eaglercraft-26.2.html";

launchButton.addEventListener("click", async () => {
  launchButton.disabled = true;
  launchStatus.textContent = "Checking for the original Eaglercraft 26.2 build…";

  try {
    const response = await fetch(runtimeUrl, { method: "HEAD", cache: "no-store" });
    if (!response.ok) {
      throw new Error("The original 26.2 runtime is not present yet.");
    }

    const frame = document.createElement("iframe");
    frame.title = "Abyss Client — original Eaglercraft 26.2";
    frame.src = runtimeUrl;
    frame.allow = "fullscreen; autoplay; gamepad";
    frame.referrerPolicy = "no-referrer";
    frame.style.cssText = [
      "position:fixed",
      "inset:0",
      "width:100vw",
      "height:100vh",
      "border:0",
      "z-index:9999",
      "background:#09090d"
    ].join(";");

    const closeButton = document.createElement("button");
    closeButton.type = "button";
    closeButton.textContent = "CLOSE ABYSS";
    closeButton.setAttribute("aria-label", "Close Abyss Client");
    closeButton.style.cssText = [
      "position:fixed",
      "top:12px",
      "right:12px",
      "z-index:10000",
      "padding:10px 14px",
      "border:1px solid #e12b3f",
      "background:#09090d",
      "color:white",
      "font:700 11px sans-serif",
      "cursor:pointer"
    ].join(";");
    closeButton.addEventListener("click", () => {
      frame.remove();
      closeButton.remove();
      launchButton.disabled = false;
      launchStatus.textContent = "Abyss Client closed.";
    });

    document.body.append(frame, closeButton);
    launchStatus.textContent = "Opening the original Eaglercraft 26.2 build…";
  } catch (error) {
    launchStatus.textContent =
      "Original 26.2 runtime not installed. Extract the Eaglercraft 26.2 (zeus) offline HTML to runtime/build/eaglercraft-26.2.html.";
    launchButton.disabled = false;
  }
});
