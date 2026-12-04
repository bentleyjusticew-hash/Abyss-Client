# Abyss Client

Abyss Client is an original black/red browser-first Minecraft client project.

## Scope
- Target: Eaglercraft 26.2
- First deliverable: browser client
- Desktop packaging: later, only if requested
- Original Abyss launcher, UI, and project identity
- No Incari, GX Client, Chromium Client, DylanClient, or other existing client is used as the Abyss codebase

## Runtime foundation

The project is being prepared for a 26.2 Eaglercraft browser build using the TeaVM/WebAssembly and WebGL browser path.

A complete, authorized 26.2 build kit and a legitimate local Minecraft 26.2 client JAR are required to produce the real game runtime. The runtime source, game files, resource packs, and generated client are not currently included in this repository. Do not commit Mojang game files, assets, account data, or generated local builds.

See [runtime/README.md](runtime/README.md) for the verified build requirements and integration boundary.

## Browser integration

Abyss will load its built 26.2 client from:

`runtime/build/abyss-26.2-u2.html`

The launcher must report a clear message until that file exists and has been tested. It must never display a fake gameplay screen or claim that the runtime is ready when it is not.

## Current milestone
- Original Abyss landing page and styling
- Browser runtime host/launch integration
- 26.2 runtime target selected
- Full game runtime not yet installed or built
- Playable browser build not yet verified

The Abyss interface is original project code. Any future runtime component must retain its own copyright notices and be used only under terms that permit the intended use.
