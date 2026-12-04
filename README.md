# Abyss Client

Abyss Client is a black/red, browser-first Minecraft 26.3 client project.

## Scope
- Target: Minecraft Java Edition 26.3 through Eagler-compatible browser networking
- First deliverable: browser client
- Desktop packaging: later, only if requested
- Original Abyss launcher, UI, and project identity

## Runtime foundation
The browser runtime is fetched locally from the pinned, GPL-licensed Incari source revision documented in [runtime/README.md](runtime/README.md). Abyss uses its browser runtime path as a separately licensed component; it does not claim the upstream runtime as original Abyss code.

To fetch the pinned source on Windows, run:

```powershell
.\scripts\bootstrap-runtime.ps1
```

The runtime setup obtains Minecraft files locally from Mojang. Do not commit game code, assets, generated builds, or account data. Follow the upstream GPL terms, its additional licence permission, and Mojang's terms. See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## Browser-only selection
The initial target is the TeaVM/WebAssembly + WebGL2 browser path. The experimental Rust target and desktop build are not part of Abyss's initial build target. Keep only the runtime modules required by the browser dependency graph; do not remove supporting modules until a clean build and tests prove they are unused.

## Current milestone
- Original Abyss landing page: `index.html`
- Abyss styling: `styles.css`
- Launch-state UI: `app.js`
- Pinned runtime bootstrap: `scripts/bootstrap-runtime.ps1`
- Runtime integration notes: `runtime/README.md`

The launcher UI is in place. The runtime source bootstrap is committed, but the runtime has not yet been fetched, built, branded, or tested inside the Abyss launcher. This repository is not yet a verified playable build.
