# Abyss 26.2 browser runtime

## Target

- Minecraft / Eaglercraft: 26.2
- Platform: browser
- Rendering: WebGL
- Compilation: TeaVM / WebAssembly
- Networking: Eaglercraft-compatible browser WebSocket transport
- Desktop and Rust targets: excluded

Abyss uses its own launcher and browser integration. It does not use Incari, GX Client, Chromium Client, DylanClient, or another finished client as its codebase.

## What is required

A playable 26.2 client needs the complete 26.2 Eaglercraft build kit, including its matching source patch bundle, project skeleton, platform sources, browser target, build scripts, and required third-party notices. It also requires a legitimate local Minecraft 26.2 client JAR and the toolchain specified by that kit.

A public patcher source repository by itself is not a complete build kit. Some public 26.2 patcher exports explicitly omit the source patch bundle, project skeleton, resource overlay, game source, and other required inputs. A repository with no reuse licence is not permission to copy its code into Abyss.

The documented 26.2 build process requires Java 17 for source reconstruction, Java 25 for compilation, Node/npm, and at least a 10 GiB build-memory budget plus operating-system reserve. 16 GiB system RAM is described as the practical minimum, not a guarantee that every machine will complete the build.

## Local build output

When the authorized kit has been supplied and its instructions followed, configure its standalone HTML output as:

`runtime/build/abyss-26.2-u2.html`

Do not add the Minecraft JAR, decompiled source, game assets, resource overlays, source patch archives, or generated client to this Git repository. Keep them in the local build workspace and follow the source kit's and Mojang's applicable terms.

## Abyss integration

The launcher looks for the local output at `runtime/build/abyss-26.2-u2.html`. It opens that file in an embedded browser frame only after checking that the output exists. The launcher must show a useful missing-build message otherwise.

Before calling the client playable, test:
- Startup and title screen
- Single-player world creation and loading
- Keyboard and mouse controls
- WebGL rendering
- Browser audio
- Eaglercraft WebSocket multiplayer
- World saving and browser persistence

## Current status

The Abyss launcher integration is being prepared. The complete authorized 26.2 build kit and local official client JAR have not been added to this project, and no playable runtime has been built or verified yet.
