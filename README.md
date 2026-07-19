# Shellcord

Shellcord is a terminal-inspired Discord theme built for developers, with modular customization, Catppuccin colors, and a clean terminal aesthetic. It is based on [System24](https://github.com/refact0r/system24).

## Installation

### Vencord

Add this raw theme URL in Vencord's theme settings:

```text
https://raw.githubusercontent.com/nihitdev/shellcord/main/theme/shellcord.theme.css
```

### BetterDiscord

Download `theme/shellcord.theme.css`, place it in your BetterDiscord themes folder, and enable **Shellcord**.

## Development

Install dependencies and generate the committed build:

```sh
npm install
npm run build
```

Edit files in `src/`, not `build/shellcord.css`. The panel label customization lives in `src/panel-labels.css`.

## Credits

Shellcord is based on System24 by refact0r and is not affiliated with or endorsed by the original project. Catppuccin Mocha colors and assets are credited to the Catppuccin project.

## License

MIT. Preserve the upstream System24 license and attribution when distributing this fork. See `LICENSE`.
