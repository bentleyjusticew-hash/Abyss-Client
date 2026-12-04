# Abyss 26.2 browser runtime

## Selected runtime

Use the original Eaglercraft 26.2 (zeus) offline browser build—not Incari, GX Client, Chromium Client, DylanClient, or another client fork.

The upstream offline download page describes the 26.2 (zeus) package as a ZIP containing one self-contained HTML file.

## Install locally

1. Open the Eaglercraft offline downloads page: https://dev.eaglercraft.com/downloads
2. Download the entry labelled **Eaglercraft 26.2 (zeus) offline**.
3. Extract the ZIP.
4. Copy the self-contained HTML file into this folder as:

   `runtime/build/eaglercraft-26.2.html`

5. Serve the Abyss project through a local web server or deploy it to a static host. Then test the Launch Client button.

Do not commit the downloaded game HTML, Minecraft assets, account data, or other game files to this repository. Keep upstream notices and follow the applicable terms.

## What Abyss changes

Abyss currently provides the original black/red launcher and embeds the original Eaglercraft page. The runtime's internal menus, game engine, and branding are not yet modified. The outer launcher is not itself a newly compiled or rebranded game engine.

## Browser verification checklist

Before calling the client ready, test:
- Runtime file loads from the expected path
- Title screen appears
- Single-player world creation and loading
- Keyboard and mouse controls
- WebGL rendering and browser audio
- Eaglercraft WebSocket multiplayer
- World saving and browser persistence

## Current status

The launcher integration is prepared for the original 26.2 (zeus) standalone HTML. The runtime file is not included in this repository, and launch/gameplay have not yet been verified.
