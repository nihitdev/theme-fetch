# Visual quality assurance

Use real Discord UI for rendering changes. Synthetic DOM fragments are suitable
only for checking that a custom property resolves.

## Test matrix

Check each relevant surface in normal, hover, focus, selected, unread, empty,
and populated states where applicable:

| Surface | Required examples |
|---|---|
| Server list | selected, unread, folder, DM button |
| Channel list | text, voice, forum, muted, unread |
| Chat | normal, reply, mention, edited, attachment, code |
| Composer | empty, typing, reply, upload |
| Member list | online, offline, role colors |
| User panel | idle, voice, Spotify active |
| Profiles | popout and full profile |
| Settings | navigation, forms, toggles |
| Search | results, filters, empty state |
| Calls | voice and video |
| Modals | confirmation, upload, invite |
| Threads/forums | list, post, composer |

## Viewports and configurations

Test at approximately 1024, 1440, and 1920 CSS pixels wide. Test default
Shellcord, optional features disabled, reduced motion, and any preset changed by
the work. Check the console for blocked assets and CSS errors.

## Acceptance checklist

- No clipping, overlap, unreadable text, or unreachable controls.
- Keyboard focus remains visible.
- Mentions, replies, unread states, and destructive actions are distinguishable.
- Motion is removed when `--animations: off` is selected.
- Text and controls remain usable at 125% browser zoom.
- Plugin-specific styling degrades cleanly when the plugin is absent.
- Before/after screenshots use the same viewport and Discord state.

Record the client, Discord version, viewport, plugins, commit, and tested
surfaces in the pull request.
