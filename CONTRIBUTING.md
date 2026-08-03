# Contributing to Shellcord

Shellcord is a terminal-inspired presentation layer built on midnight. Before
editing, reproduce the behavior with midnight alone:

- Shared Discord structure, component behavior, and design-system mappings
  belong in [midnight](https://github.com/refact0r/midnight-discord).
- ASCII treatments, panel labels, unrounding, Shellcord defaults, palettes, and
  deliberate terminal presentation belong here.

## Local workflow

1. Install dependencies with `npm ci`.
2. Edit files under `src/` or public defaults in `theme/shellcord.theme.css`.
3. Run `npm run build`.
4. Run `npm run check`.
5. For rendering changes, follow [docs/VISUAL_QA.md](docs/VISUAL_QA.md).

For desktop live development, copy `.env.example` to `.env`, set one or more
comma-separated `DEV_OUTPUT_PATH` values, and run `npm run dev`. For browser
injection, use [docs/BROWSER_DEV.md](docs/BROWSER_DEV.md).

Never edit `build/shellcord.css` by hand. When adding or removing a source
module, update `sourceFiles` in `scripts/theme.config.js`.

## Pull requests

Describe the user outcome, affected Discord surfaces, upstream ownership
decision, verification performed, and rollback. Include before/after screenshots
for visual changes. New or renamed public variables must be added to
`scripts/public-variables.json` and documented in the theme file.

The compatibility copies in `theme/system24.theme.css` and `theme/flavors/`
remain upstream-branded intentionally. Do not make Shellcord product changes in
those files unless the change explicitly maintains that compatibility surface.
The top-level `main.css` is a retained legacy compatibility snapshot, not a
build input. Do not edit it; all compiled Shellcord changes belong in `src/`.

Discord CSS-module class suffixes are generated and can change between client
releases. Prefer stable IDs, data attributes, and plugin-owned classes when they
target the same element precisely. When no safe semantic hook exists, keep the
hashed selector and cover that surface in the visual QA matrix instead of
replacing it with a broad substring match.
