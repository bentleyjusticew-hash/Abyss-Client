# Abyss browser runtime

Abyss uses a pinned upstream browser-runtime source as its first playable-runtime foundation. The source is fetched locally by `scripts/bootstrap-runtime.ps1`; it is not copied into this repository.

## Pinned source

- Project: [incari-client/incari-client](https://github.com/incari-client/incari-client)
- Revision: `12ed309339ffc2a8535e079e1d2271861c17d2f2`
- Target: Minecraft Java Edition 26.3, in a browser through TeaVM/WebAssembly and WebGL2
- Runtime licence: GPL-3.0-or-later with the upstream `LICENSE-EXCEPTION.txt`

The upstream source repository does not contain Minecraft game code or assets. Its setup process downloads the official game from Mojang and decompiles it locally. You must follow Mojang's terms and the upstream project's usage rules. Do not commit generated game files, game assets, compiled client builds, or private account data.

## Keep the browser path only

Abyss's initial target is the browser build. Use the upstream `app-web` path and its required dependencies:

- `app-web` — browser entry point, loader, and TeaVM build
- `platform-api` and `platform-web` — browser input, canvas, audio, storage, and WebSocket platform
- `render-webgl2` — browser graphics backend
- `client`, `net`, and `mesher` — game integration, Eagler WebSocket protocol, and terrain work
- `web-classlib` and the upstream build tools — TeaVM compatibility and build pipeline

The upstream Gradle dependency graph may require supporting modules such as `framework`, `features`, `online`, or `via`; do not delete them until that graph and the build tests prove they are unused. Abyss will not build the desktop target or the experimental Rust target. No Rust runtime is part of the Abyss browser target.

## Bootstrap on Windows

From the repository root in PowerShell:

```powershell
.scriptsootstrap-runtime.ps1
cd .untimeincari-upstream
npm ci
.incari.cmd setup
.gradlew.bat :app-web:teavm
.gradlew.bat :app-web:serve
```

The upstream setup requires its documented JDK, Node.js, memory, and official Minecraft account prerequisites. The browser runtime must be built and tested locally before Abyss can point its launch flow at it.

## Integration boundary

The upstream runtime remains a separately licensed component. Abyss's original black/red launcher and UI remain in the root project. Any modifications to upstream GPL-covered code must retain its notices, be marked as modified, and be made available under the applicable GPL terms. Third-party libraries keep their own licences.
