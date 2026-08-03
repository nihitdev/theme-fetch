# Shellcord

A TUI-style CSS theme for Discord built on top of [midnight](https://github.com/refact0r/midnight-discord). Shellcord began as a System24 fork. It is not a standalone theme: `src/main.css` imports midnight's published build, then Shellcord adds its own defaults and overrides. The maintainer may be running it through desktop Vencord/BetterDiscord (`npm run dev` + `DEV_OUTPUT_PATH`) or testing in a browser tab (`npm run serve`). Most of the time you can just edit files; only spin up the browser flow when told.

## Layout

- `src/*.css` — Shellcord source, layered after midnight:
  - `main.css` — midnight import, fonts, inherited defaults, palette, and the small set of general Shellcord overrides.
  - `ascii.css` — ASCII channel titles and loading screens.
  - `colors.css` — System24-specific status-color aliases. Most shared Discord color mapping lives upstream in midnight.
  - `panel-labels.css` — optional labels around major panels.
  - `spotify-bar.css` — optional text-style Vencord Spotify progress bar.
  - `unrounding.css` — square corners, avatars, and status indicators.
- `theme/shellcord.theme.css` — canonical, user-facing Shellcord theme file and public variables.
- `theme/system24.theme.css` and `theme/flavors/system24-*.theme.css` — upstream-branded compatibility snapshots. They import System24's build and are not Shellcord sources or alternate Shellcord installers.
- `main.css` (repository root) — retained legacy compatibility snapshot. It is not a build input; never make source changes here.
- `build/shellcord.css` — generated from `src/*.css` by the build tooling, committed to git, and imported by user theme files. **Don't hand-edit.**
- `scripts/theme.config.js` — Shellcord-specific paths, import, name, and explicit source order used by the shared dev tooling.
- `scripts/build.js` — deterministic compiler (`npm run build`); `dev.js` and `serve.js` both use it.
- `scripts/dev.js` — rebuilds `build/shellcord.css`, expands the build import into each `DEV_OUTPUT_PATH`, and watches `src/` plus `theme/shellcord.theme.css`.
- `scripts/serve.js` + `scripts/inject.js` + `scripts/theme-dev.user.js` — browser dev flow (`npm run serve`).
- `docs/BROWSER_DEV.md` — browser injection and verification flow.

## Shellcord vs. midnight

- Put TUI-specific presentation here: ASCII treatments, panel labels, unrounding, Shellcord defaults, and deliberate overrides of midnight.
- Put shared Discord structure and design-system mappings in midnight: app chrome, chatbar, top bar, profiles, modals, shared colors, and other behavior System24 inherits unchanged.
- Shellcord development assumes the published midnight import is working. Fix and verify upstream problems in midnight first, then return here to test the Shellcord layer.

## Hard rules

- Edit `src/*.css`, never `build/shellcord.css` or the top-level `main.css`. Run `npm run build` to regenerate the committed build, or `npm run dev` when using `DEV_OUTPUT_PATH`.
- When adding or removing a source file, update the ordered `sourceFiles` list in `scripts/theme.config.js`; builds fail on an unlisted or missing CSS file.
- Shellcord's inherited defaults live in `src/main.css`; its supported user-facing defaults live in `theme/shellcord.theme.css`. Keep shared public variables aligned where applicable and update `scripts/public-variables.json` when adding or renaming them. Do not synchronize Shellcord defaults into the upstream compatibility snapshots.
- `npm run dev` requires `DEV_OUTPUT_PATH` in `.env` (comma-separated paths are supported). `npm run build` and `npm run serve` do not.
- `scripts/build.js`, `dev.js`, `serve.js`, `inject.js`, `theme-dev.user.js`, and `docs/BROWSER_DEV.md` are intentionally identical to midnight's copies. Keep theme-specific behavior in `scripts/theme.config.js` and theme ownership guidance in `AGENTS.md`.
- Don't add `!important` merely to fight specificity—tighten the selector first.
- Discord and plugin CSS-module selectors (for example, `.content_a2f514` and `.container__01ae2`) are generated and may change without notice. Prefer stable IDs, data attributes, or plugin-owned classes when they identify the same element without broadening the match. If no safe semantic hook exists, retain the generated selector and include its surface in Discord visual QA.

## Experimental agentic development

If you're driving Discord through the chrome-devtools MCP to access Discord HTML/CSS or verify changes visually, see [`docs/BROWSER_DEV.md`](./docs/BROWSER_DEV.md). It covers local injection, transient UI states, and verification against real Discord rather than synthetic DOM fragments. The dependency ownership rules remain in this file.
