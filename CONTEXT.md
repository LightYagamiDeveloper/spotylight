# SpotyLight Context

SpotyLight is a desktop music client for self-hosted servers (Navidrome,
Jellyfin, OpenSubsonic).

## Glossary

- **Server**: a configured backend music source (Navidrome, Jellyfin, or Subsonic-compatible).
- **Player**: playback engine and queue state (web player, MPV, or DLNA output).
- **Renderer**: React UI running in the Electron renderer process.
- **Main process**: Electron main process handling OS integration, IPC handlers,
  and services.
- **Remote**: web remote control interface served by the app.
- **Custom theme**: user-provided theme JSON/CSS loaded from the themes directory.

## Boundaries

- Main process code lives under `src/main`.
- Preload/IPC bridge lives under `src/preload`.
- Renderer UI lives under `src/renderer`.
- Shared types/utilities live under `src/shared`.
- Remote UI lives under `src/remote`.
