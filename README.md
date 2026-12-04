# Abyss Client

Abyss Client is an original black/red browser launcher for the original Eaglercraft 26.2 (zeus) browser build.

## Scope
- Target: original Eaglercraft 26.2 (zeus)
- First deliverable: browser client
- Desktop packaging: later, only if requested
- Original Abyss launcher, UI, and project identity
- No Incari, GX Client, Chromium Client, DylanClient, or other client fork is used as the Abyss codebase

## Runtime foundation

Abyss is designed to launch the original, separately obtained Eaglercraft 26.2 standalone HTML build. The upstream offline download is distributed as a ZIP containing one self-contained HTML file.

Download the 26.2 (zeus) offline ZIP from the Eaglercraft downloads page, extract its HTML file, and place a copy at:

`runtime/build/eaglercraft-26.2.html`

Do not commit the downloaded game build, Minecraft assets, account data, or other game files to this repository. Keep the original notices and follow the upstream terms.

## Browser integration

The Abyss launcher loads `runtime/build/eaglercraft-26.2.html` in an iframe when the file is present. The Abyss launcher supplies the black/red outer interface; it does not claim to have modified the internal Eaglercraft game menus or engine.

## Current milestone
- Original Abyss landing page and styling
- Browser runtime host/launch integration
- Original Eaglercraft 26.2 (zeus) selected as runtime
- Runtime file is not included in this repository
- Playable browser launch must still be tested after the runtime is placed locally

The Abyss interface is original project code. The Eaglercraft runtime and game content retain their own rights and notices.
