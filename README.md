# Abyss Client

An original Eaglercraft 26.3 browser client project.

## Scope
- Target: Eaglercraft 26.3
- First deliverable: browser client
- Later deliverable: desktop packaging of the same original client
- Original Abyss black/red interface and project code

## Project rules
- Do not use Incari, DylanClient, or other third-party client forks as the project base.
- Do not bundle or redistribute Minecraft game code/assets without the required rights.
- Keep the Eaglercraft runtime and the Abyss interface as separate, clearly documented layers.

## Current milestone
The original browser interface shell is committed:
- `index.html` — page structure and client status
- `styles.css` — responsive black/red Abyss design
- `app.js` — launch-state interaction

This is currently an interface preview, not a playable client. The Eaglercraft 26.3 runtime, rendering/game loop, input handling, and connection integration still need to be implemented and tested.
