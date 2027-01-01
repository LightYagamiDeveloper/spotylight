# Dependency maintenance notes

Recorded on 2026-12-23 while cleaning up unmaintained packages. Each package was
checked for where it is used, whether a maintained alternative exists, and its
license. A package is only replaced when the swap is drop-in and the build stays
green; otherwise it stays and the reason is written down here.

## Type packages (@types)

| Package | Installed | Needed? | Why |
| --- | --- | --- | --- |
| `@types/react-window` | 1.8.8 | yes | `react-window` is still pinned to 1.8.11 (used in `src/renderer/components/item-list/item-grid-list/item-grid-list.tsx`) and ships no types. The deprecated package is the 2.0.0 stub for react-window v2; this project resolves 1.8.8, the real v1 types. |
| `@types/source-map-support` | 0.5.10 | yes | `source-map-support` is not a runtime dependency, but `src/main/index.ts` imports it dynamically. Removing the types fails `typecheck:node` with TS2307 (verified). |
| `@types/electron-localshortcut` | 3.1.3 | yes | `electron-localshortcut` has no bundled types. Removing the types only passes because `noImplicitAny` is false, which would silently lose type safety. |

None of the three can be removed without losing types or breaking the typecheck.

## Packages kept

| Package | Version | License | Used in | Alternative considered | Why it stays |
| --- | --- | --- | --- | --- | --- |
| `clsx` | 2.1.1 | MIT | 101 files | `classnames` | Still maintained (2.1.1 published 2026) and stable. `classnames` has the same job, so a swap would be churn without a benefit. |
| `is-electron` | 2.2.2 | MIT | 84 files | own `isElectron()` helper | The implementation is a few lines, but replacing it means touching 84 import sites. Not drop-in, no functional gain. |
| `md5` | 2.3.0 | BSD-3-Clause | `src/renderer/api/subsonic/subsonic-controller.ts` | `@noble/hashes` | Used for the Subsonic token (MD5 of password + salt) in the renderer, where `node:crypto` is not available. `@noble/hashes` returns bytes, so it needs a wrapper and is not drop-in. |
| `mpris-service` | 2.1.2 | MIT | `src/main/index.ts` (+ local typings) | `dbus-next` directly | Provides the Linux MPRIS interface. Reimplementing it on dbus-next is a rewrite, not a drop-in. The package still works and has local type declarations. |
| `butterchurn-presets` | 3.0.0-beta.4 | MIT | visualizer presets | none | Preset data paired with `butterchurn` (same beta line). No maintained replacement exists; the visualizer only imports the preset bundles. |
| `electron-localshortcut` | 3.2.1 | MIT | `src/main/index.ts` | Electron `before-input-event` / `globalShortcut` | Local (focused window) shortcuts are not offered by Electron's built-in APIs. A rewrite would change behavior, not a drop-in swap. |
| `postcss-simple-vars` | 7.0.1 | MIT | `postcss.config.cjs` | `postcss-custom-properties` | Uses the `$var` syntax of the Mantine preset setup; the maintained alternative expects CSS custom properties (`--var`), so it is not drop-in. |
| `string-to-color` | 2.2.2 | MIT | `src/shared/utils/string-to-color.ts` | own hash helper | The generated colors depend on this package's hash plus its color-name dictionary. A reimplementation would change the colors across the UI, so it is not behavior-preserving. |
| `validate-color` | 2.2.4 | MIT | `src/main/features/core/custom-themes/index.ts` | `colord` | `colord` is maintained, but its parser accepts a different set of CSS color values and there are no tests for custom themes to prove parity. Possible future swap after adding tests. |
| `vite-plugin-conditional-import` | 0.1.7 | MIT | `electron.vite.config.ts` | manual `define` + conditionals | Resolves platform-specific imports in the main build. Replacing it means rewriting the imports it handles, not a drop-in. |
| `vite-plugin-dynamic-import` | 1.6.0 | MIT | `electron.vite.config.ts` | `import.meta.glob` / `@rollup/plugin-dynamic-import-vars` | Still published (2026) and required by the dynamic imports in the main build. The alternatives require rewriting those imports. |
| `electron-devtools-installer` | 4.0.0 | MIT | `src/main/index.ts` (development only) | Electron `session.extensions.loadExtension` | The Electron API needs a local extension path; this package downloads and installs the DevTools extensions. Not drop-in for a dev-only convenience. |

## Notes

- Node is now declared in `package.json` (`engines.node: >=24`) and `.nvmrc`
  (24), matching the Node 24 image used by the Docker build.
- `i18next-parser` was replaced by `i18next-cli`. The config lives in
  `i18next.config.ts` and keeps the same input globs, output catalog, sort order
  and 4-space indentation as before. The catalog at `src/renderer/i18n/locales/`
  is a key inventory only; the runtime translations loaded by the app are
  `src/i18n/locales/*.json` and are not touched by extraction.
