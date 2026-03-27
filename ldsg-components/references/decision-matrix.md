# Decision Matrix

Use this file first when the task is about choosing between neighboring LDSG components.
For iOS, Android, or Flutter implementation/review work, pair the chosen component with [`platform-translation-guide.md`](./platform-translation-guide.md).

## Inputs

- Use `checkbox` for multiple selection.
- Use `radio-button` for single selection within a visible set.
- Use `chip` when the selection UI should feel compact or token-like.
- Use `switch` for an immediate on/off state change.
- Use `pulldown` when there are many options and screen space is tight.
- Use `slider` when the value lives on a range.
- Use `stepper` when the value changes in small increments.
- Use `text-input` for short, critical input.
- Use `text-area` for multi-line text.

## Navigation

- Use `tab` for local navigation across a small set of peer views.
- Use `tab-expanded-tab-list` when the user needs to scan many tabs at once.
- Use `segmented-control` for switching between a few closely related modes.
- Use `bottom-navigation` for top-level mobile destinations.
- Use `side-drawer` when the information architecture is broader than a bottom nav can hold.
- Use `top-navigation` when the page needs framing, title, and LIFF-specific chrome.
- Use `footer` only for mobile-only supplementary navigation and site information.

## Feedback And Overlays

- Use `snackbar` for lightweight temporary feedback tied to an action.
- Use `toast-overlay` for status updates such as progress, completion, or errors.
- Use `tooltip` for brief supplemental guidance.
- Use `popup` when confirmation or interruption is intentional.
- Use `bottom-sheet` when the content is richer than a popup and should rise from the bottom.
- Use `pulldown-menu` for compact contextual actions.

## Indicators

- Use `badge` for count or novelty markers.
- Use `page-controller` for desktop-style pagination controls.
- Use `page-indicator` for the current page among a finite sequence.
- Use `progress-indicator` for measurable progress over time.

## Buttons And Content

- Use `action-button` for standard task completion or CTA patterns.
- Use `floating-action-button` for a single promoted action layered above content.
- Use `icon-button` when the action belongs inside another component or dense chrome.
- Use `avatar`, `tag`, `image-grid`, `skeleton`, and `video-player` when the task is primarily presentational rather than navigational.
