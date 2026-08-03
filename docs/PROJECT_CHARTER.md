# Shellcord project charter

## Product goal

Make Discord feel like a polished terminal workspace while preserving
readability, navigation clarity, accessibility, and compatibility with common
desktop theme clients.

## Design principles

1. Readable: terminal styling must not reduce message comprehension.
2. Predictable: major Discord surfaces should behave consistently.
3. Customizable: supported behavior is exposed through documented variables.
4. Resilient: isolated Discord or midnight changes should not collapse layouts.
5. Distinctive: additions should reinforce the TUI identity.

## Definition of success

A change must improve information hierarchy, accessibility, compatibility,
maintainability, customization, or terminal identity without materially
regressing another dimension.

## Ownership

Shared Discord structure belongs in midnight. Shellcord owns its terminal
presentation, defaults, optional TUI features, and palettes. Compatibility
copies are not the Shellcord public API.
