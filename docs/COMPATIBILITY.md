# Compatibility policy

## Supported targets

| Target | Support |
|---|---|
| Vencord desktop | Primary |
| BetterDiscord desktop | Primary |
| Discord web with local injector | Development verification |
| Mobile clients | Unsupported |

The latest stable Discord release and current client releases are the intended
targets. Plugin integrations are best-effort unless explicitly listed in a
release note.

## Update response

Core navigation, chat, composer, or settings breakage should be acknowledged
within 24 hours and targeted for a fix within 72 hours. Generated Discord class
selectors are tracked as maintenance risk by `npm run metrics`.

The current generated-selector surfaces are the Discord loading screen
(`.content_a2f514` and related spinner/text classes), panel layout and labels
(`.container__01ae2` and the other panel CSS-module classes), avatar/status SVGs,
and a small number of Vencord/Equicord controls. No equally precise semantic
hooks currently exist for these elements. Audit them after Discord updates and
run the matching checks in `docs/VISUAL_QA.md`; do not replace them with broad
`[class*="..."]` selectors that can affect unrelated elements.

Before reporting a problem, disable Shellcord and test midnight alone. Shared
breakage belongs upstream. Include client, commit/tag, plugins, reproduction
steps, affected surface, and screenshots.

## Release channels

- **Edge:** `theme/shellcord.theme.css` tracks the repository's `main` build.
- **Stable:** the `shellcord.theme.css` asset attached to a tagged GitHub release
  imports that tag's immutable build.
