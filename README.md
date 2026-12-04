# Abyss Client

Abyss Client is an original black/red browser launcher for the original Eaglercraft 26.2 (zeus) browser build.

## Use it

1. Open https://dev.eaglercraft.com/downloads
2. Download **Eaglercraft 26.2 (zeus) offline** and extract the ZIP.
3. Open Abyss Client in a browser.
4. Select **LOAD 26.2 HTML** and choose the extracted standalone HTML file.
5. Press **LAUNCH CLIENT**.

For a self-hosted deployment, place the standalone HTML at `runtime/build/eaglercraft-26.2.html` and serve the project over HTTP(S).

## Scope

- Original Eaglercraft 26.2 (zeus), browser-only first milestone
- Original Abyss launcher interface and branding
- No client forks, Rust, or desktop wrapper in this milestone

The game HTML and Minecraft assets are not included in this repository. Keep the upstream build separate and follow its terms. Abyss currently wraps the original runtime; it does not modify the internal game engine or menus.

## Status

The launcher supports selecting a local standalone HTML file and opening it in a full-screen iframe. Actual gameplay, browser compatibility, multiplayer, and saving still need testing.
