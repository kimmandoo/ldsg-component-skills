# Platform Translation Guide

Use this guide when the target implementation or review surface is iOS, Android, or Flutter. Pair it with the chosen component reference. This file does not replace the component docs; it tells you how to translate and audit them on native platforms.

## Support Model

| Target | Current support mode | Strong signals in the current corpus | Known gap |
| --- | --- | --- | --- |
| iOS UIKit / SwiftUI | Translation + review support | `top-navigation`, `popup`, `bottom-sheet`, `snackbar`, `video-player`, and `action-button` contain direct iOS/mobile notes. | No UIKit or SwiftUI code tabs in the corpus. |
| Android View/XML / Jetpack Compose | Translation + review support | `top-navigation` and `video-player` include explicit iOS/Android differences, and multiple overlays carry mobile behavior guidance. | No Android View or Compose code tabs in the corpus. |
| Flutter | Translation + review support | LDSG states, behavior, sizing, overlay, and mobile-only rules can be translated to Flutter widgets. | No Flutter-specific source annotations or Flutter code examples in the corpus. |

## Recommended Loading Order

1. Use `inventory.md` or `decision-matrix.md` to choose the component.
2. Read the target component reference.
3. Read any linked exception note such as `exceptions/top-navigation-liff.md`.
4. Read this guide to map LDSG rules to UIKit, SwiftUI, Android Views, Compose, or Flutter.

## Translation Defaults

Use platform APIs as implementation vehicles, not as the source of truth.

| LDSG concern | iOS UIKit / SwiftUI | Android Views / Compose | Flutter |
| --- | --- | --- | --- |
| Navigation chrome | `UINavigationBar`-style chrome, custom headers, `NavigationStack`, safe-area-aware title/action layout | `Toolbar`, app bars, `Scaffold`, navigation bars, insets-aware title/action layout | `AppBar`, `NavigationBar`, `Scaffold`, `SafeArea` |
| Overlays and modals | presentation controllers, sheets, `fullScreenCover`, interactive dismissal rules | dialogs, bottom sheets, back handling, window insets | `showDialog`, `showModalBottomSheet`, `Navigator`, `SafeArea` |
| Lists and grids | `UITableView`, `UICollectionView`, `List`, `LazyVGrid` | `RecyclerView`, `LazyColumn`, `LazyVerticalGrid` | `ListView`, `GridView`, slivers |
| Inputs and selection | UIKit controls or custom composites, SwiftUI bindings and focus handling | Material inputs, view state, Compose state hoisting and semantics | Material/Cupertino input widgets, form state, semantics |
| Feedback components | native-safe banners, snackbars, alerts, transient overlays | snackbars, dialogs, toasts/overlays, system bar overlap handling | `SnackBar`, overlays, dialogs, theme-safe transient feedback |

## Cross-Platform Review Checklist

- Confirm the implementation still matches LDSG anatomy, slot structure, and state coverage.
- Preserve LDSG behavior before optimizing for platform style. Native idioms are allowed only where LDSG does not lock the behavior.
- Keep mobile-only, LIFF-only, and OS-specific notes explicit instead of silently flattening them.
- Check safe areas, system bars, home indicator or navigation bar insets, and keyboard-driven layout changes.
- Check accessibility semantics, focus order, text scaling, and touch-target viability.
- Separate two findings types:
  - LDSG mismatch: the UI violates LDSG behavior, sizing, or composition.
  - Platform quality issue: the UI is LDSG-correct but implemented in a fragile or non-idiomatic way.

## Platform-Specific Review Focus

### iOS UIKit / SwiftUI

- Safe area handling around status bar, home indicator, bottom controls, and transient overlays
- Dynamic Type and text truncation behavior
- VoiceOver labels, traits, and reading order
- Sheet, full-screen, and interactive-dismiss behavior
- Navigation container expectations when reusing LDSG header or top-navigation patterns

### Android Views / Jetpack Compose

- Status/navigation bar insets and gesture navigation overlap
- Back handling for dialogs, sheets, and nested navigation
- TalkBack semantics and touch target sizing
- State hoisting or state restoration, especially in Compose
- Layout behavior under keyboard, split-screen, and density differences

### Flutter

- `SafeArea` and `MediaQuery` use around overlays and bottom controls
- `Semantics` coverage and focus traversal
- `Navigator` and overlay lifecycle behavior
- Consistent choice of Material or Cupertino expression inside the host app
- Theme, text scale, and layout behavior under keyboard and screen-size changes

## Platform-Sensitive References In This Corpus

### Buttons

- [`buttons/action-button.md`](./buttons/action-button.md): hover is PC-web-only; the design spec also calls out home-indicator variants for larger iOS devices.

### Contents

- [`contents/image-grid.md`](./contents/image-grid.md): mobile-only component, so do not force-fit it into tablet or desktop patterns without separate design approval.
- [`contents/skeleton.md`](./contents/skeleton.md): LIFF close-button area is native, so skeleton coverage cannot include that region.
- [`contents/video-player.md`](./contents/video-player.md): Theme A is mobile-oriented, Theme B is PC-oriented; full-screen behavior differs between iOS and Android, and home-indicator height matters on iOS.

### Navigations

- [`navigations/footer.md`](./navigations/footer.md): mobile-only footer guidance.
- [`navigations/top-navigation.md`](./navigations/top-navigation.md): explicit iOS/Android height differences, but the document is LIFF-scoped. Treat it as a visual and behavioral reference, not a universal native app-bar spec.
- [`exceptions/top-navigation-liff.md`](./exceptions/top-navigation-liff.md): required context before applying `top-navigation` literally.

### Overlays

- [`overlays/popup.md`](./overlays/popup.md): fixed width, capped height, and a LIFF/iPhone SE overlap warning. If content grows, switch to bottom sheet instead of stretching popup behavior.
- [`overlays/bottom-sheet.md`](./overlays/bottom-sheet.md): modal vs interactive type, handlebar behavior, keyboard handling, scroll area rules, safe-area limits, and explicit "not for tablets/PCs" guidance.
- [`overlays/snackbar.md`](./overlays/snackbar.md): safe-area spacing is explicit, including iPhone X+ home-indicator handling.

## What Not To Infer

- Do not claim the corpus includes UIKit, SwiftUI, Android View, Compose, or Flutter source examples unless a component reference explicitly provides them.
- Do not generalize LIFF-specific navigation guidance to every native iOS or Android app container.
- Do not assume Flutter support means Cupertino-only or Material-only. Choose the host-app convention, then preserve LDSG behavior and state rules.
