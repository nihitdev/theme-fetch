# Design decision log

Record durable decisions using: date, context, alternatives, decision,
consequences, and revisit condition.

## 2026-07-27 — Distribution channels

**Context:** The online installer tracks `main`, making every merge an immediate
user update.

**Decision:** Keep the current URL as an edge channel and package a tag-pinned
installer for stable releases.

**Consequences:** Maintainers must update metadata and publish tags deliberately.
Users can roll back to an earlier release asset.

**Revisit when:** A dedicated CDN or automated update service is introduced.

## 2026-07-27 — Legacy System24 files

**Context:** Upstream-branded theme and flavor files remain in the repository.

**Decision:** Preserve them as compatibility snapshots, document their ownership,
and exclude them from Shellcord's public-variable contract.

**Consequences:** Shellcord changes target `theme/shellcord.theme.css`; legacy
renaming can be considered separately without silently breaking existing URLs.

**Revisit when:** Usage data supports migration or removal.

## 2026-07-27 — Top-level `main.css`

**Context:** A historical top-level CSS aggregate exists alongside the configured
`src/` modules and generated `build/shellcord.css`.

**Decision:** Treat it as an unmaintained compatibility artifact. It is not a
build input or distributable and must not be edited for Shellcord changes.

**Consequences:** The file remains available to avoid an unresearched breaking
deletion, while contributor guidance points exclusively to configured sources.

**Revisit when:** Repository or download usage confirms it can be removed.
