# Configuration presets

Copy only the variables shown into the `body` block of
`theme/shellcord.theme.css`.

## Pure TUI

```css
--unrounding: on;
--panel-blur: off;
--ascii-titles: on;
--panel-labels: on;
--custom-spotify-bar: on;
```

## Soft terminal

```css
--unrounding: off;
--panel-blur: on;
--blur-amount: 18px;
--ascii-titles: on;
--panel-labels: on;
```

## Maximum readability

```css
--animations: off;
--panel-blur: off;
--ascii-titles: off;
--gap: 12px;
--border-thickness: 2px;
```

## Compact

```css
--gap: 8px;
--top-bar-height: 8px;
--small-user-panel: on;
--chatbar-height: 47px;
```

## Reduced motion

```css
--animations: off;
--list-item-transition: none;
--dms-icon-svg-transition: none;
--border-hover-transition: none;
```

These are configuration recipes, not separate distributions. Validate changed
presets against `docs/VISUAL_QA.md`.
