---
name: ldsg-components
description: Choose, implement, and review LINE LDSG components using a local extracted corpus. Use when Codex needs to select the right LDSG component for a UI, compare neighboring LDSG components, apply LDSG component rules during web, iOS, Android, or Flutter implementation, or review screens and code against LDSG anatomy, states, behavior, design specs, do/don't guidance, and code-tab notes where available.
---

# LDSG Components

## Overview

Use this skill when the task is about choosing, applying, or reviewing a component from the LINE Design System for Global Family Service (LDSG).

The local corpus is extracted from the LDSG Components site, but this skill is not limited to web implementations. Use it to translate LDSG guidance into iOS UIKit, SwiftUI, Android View/XML, Jetpack Compose, and Flutter code while keeping LDSG anatomy, states, behavior, specs, and do/don't rules as the source of truth.

## Quick Start

- Read `references/inventory.md` first to see the available component families and local reference paths.
- For choice problems, read `references/decision-matrix.md` first, then load only the candidate component files.
- For implementation or review problems, load the target component file directly and use `references/glossary.md` when the source section names need clarification.
- For iOS, Android, or Flutter work, read `references/platform-translation-guide.md` and treat the LDSG component reference as the behavioral spec, then map it to native platform primitives instead of copying web-oriented structure literally.

## Workflows

### Choose A Component

1. Read `references/inventory.md` and `references/decision-matrix.md`.
2. Narrow the candidates to one family or a small neighboring set.
3. Read only those component references.
4. Recommend a component with reasons tied to usage, states, behavior, and tradeoffs.

### Implement With A Component

1. Read the component reference file.
2. Focus on `Anatomy`, `Element Patterns and Types`, `States`, `Behavior`, `Usage`, and `Code` if present.
3. Treat fixed constraints as non-negotiable and customization notes as the allowed variation surface.
4. If the reference lists a linked dependency, read the matching file in `references/exceptions/`.

### Implement For iOS, Android, Or Flutter

1. Read the target component reference file, `references/platform-translation-guide.md`, and `references/glossary.md`.
2. Map LDSG anatomy and behavior to the closest platform primitive:
   - iOS UIKit: `UIView`/`UIViewController` compositions, `UICollectionView` or `UITableView`, presentation controllers, navigation bars, and platform accessibility APIs.
   - SwiftUI: view composition, state bindings, modifiers, `NavigationStack`, sheet or full-screen presentation, and accessibility modifiers.
   - Android Views/XML: Material components, custom views, RecyclerView-based compositions, dialogs/sheets, navigation chrome.
   - Jetpack Compose: composables, state hoisting, modifiers, semantics, Scaffold/navigation patterns.
   - Flutter: Material/Cupertino widgets, widget composition, ThemeData, semantics, Navigator/Scaffold patterns.
3. Preserve LDSG-defined states, hierarchy, sizing constraints, and interaction rules even when the platform API uses different names.
4. Prefer platform-native implementation details only where LDSG does not fix the behavior. Match LDSG intent first, then choose the most idiomatic iOS, Android, or Flutter expression.
5. When the component is marked mobile-only or has explicit OS differences, keep those distinctions visible in the implementation plan and code review.

### Review A Screen Or Code Path

1. Read the component reference file for the component under review.
2. Compare the design or code against anatomy, state coverage, behavior rules, sizing/spec constraints, and do/don't guidance.
3. Call out specific LDSG mismatches, not general design taste.
4. When a mismatch is allowed by customization guidance, say that explicitly.

### Review iOS, Android, Or Flutter Code

1. Read the component reference file for the target component, `references/platform-translation-guide.md`, and any linked exception note.
2. Compare the platform implementation against LDSG anatomy, state model, behavior, accessibility expectations, and sizing constraints.
3. Check platform-specific concerns explicitly:
   - iOS: safe areas, presentation and dismissal behavior, Dynamic Type, VoiceOver semantics, and navigation container behavior.
   - SwiftUI: state flow, layout constraints, modifier order, safe areas, accessibility modifiers, and navigation or sheet integration.
   - Android: system bars, back handling, touch targets, TalkBack semantics, Material state handling.
   - Compose: recomposition-safe state, semantics, layout constraints, Scaffold/navigation integration.
   - Flutter: widget tree structure, safe areas, semantics, Navigator/overlay behavior, theme consistency.
4. Flag cases where the code is platform-idiomatic but LDSG-incompatible, and separately flag cases where the code is LDSG-correct but implemented in a fragile or non-idiomatic way.

## Platform Translation Rules

- Treat LDSG `Anatomy`, `States`, `Behavior`, `Usage`, `Design Specs`, and `Do / Don't` as the primary spec. Platform component APIs are implementation vehicles, not the source of truth.
- Match by behavior and role, not by component name alone. For example, an LDSG overlay may map to different iOS, Android, or Flutter primitives depending on dismissal model, elevation, and interruption level.
- Preserve all user-visible states: default, pressed, focused, selected, disabled, error, loading, expanded, collapsed, or any other state documented in the component reference.
- Preserve LDSG spacing, typography, icon treatment, and interaction hierarchy, but adapt to platform-safe areas, system bars, density, and accessibility requirements.
- When LDSG contains OS-specific guidance, keep it explicit. `Top Navigation` includes iOS/Android differences, and some components are marked mobile-only.
- If the local component `Code` section is present but web-oriented or incomplete for native work, rely on LDSG design rules first and use native framework best practices second.

## Coverage Snapshot

The current local corpus covers 34 components across 6 families:

- `buttons`: 3
- `contents`: 5
- `indicators`: 4
- `inputs`: 9
- `navigations`: 7
- `overlays`: 6

Pay extra attention to platform-sensitive entries:

- `contents/image-grid.md`: mobile-only component.
- `navigations/footer.md`: mobile-only component.
- `navigations/top-navigation.md`: explicit iOS/Android differences, but also LIFF-constrained guidance that should not be generalized blindly to every native app bar.
- `contents/video-player.md`: includes device and OS-specific playback/full-screen notes.
- `overlays/bottom-sheet.md`: strong mobile behavior guidance around dismissal, keyboard, safe area, and scroll interaction.
- `references/exceptions/top-navigation-liff.md` and `references/exceptions/bottom-sheet-connectors.md`: out-of-band context for linked dependencies or extraction edge cases.

## Reference Map

- `references/inventory.md`: full component inventory and family map.
- `references/decision-matrix.md`: fast routing for neighboring component choices.
- `references/platform-translation-guide.md`: native-platform translation defaults, support boundaries, and review checklists for iOS, Android, and Flutter work.
- `references/glossary.md`: meaning of the recurring LDSG source sections.
- `references/buttons/*.md`, `references/contents/*.md`, `references/indicators/*.md`, `references/inputs/*.md`, `references/navigations/*.md`, `references/overlays/*.md`: extracted component references.
- `references/exceptions/*.md`: linked dependency or extraction edge cases.

## Notes

- The corpus is generated from live LDSG Gatsby `page-data.json` payloads and may simplify rich HTML into plain markdown.
- When a critical detail looks ambiguous, cite the source URL from the component reference and prefer the live LDSG page.
- `references/platform-translation-guide.md` is the hand-maintained native overlay for this corpus. Keep it aligned with platform-sensitive component guidance after every refresh.
- The corpus is still LDSG-site-first. iOS, Android, and Flutter support in this skill means translating LDSG rules into native implementation guidance, not assuming the site already provides platform-specific code.
- For refresh or regeneration work, switch to `$ldsg-components-sync`.

