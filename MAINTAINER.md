# Maintainer Guide

This repository has two layers:

- Generated LDSG component references under `ldsg-components/references`
- Hand-maintained skill/docs overlays that explain how to use those references for web, iOS, Android, and Flutter work

The generated corpus is source-derived. The platform support story depends on the hand-maintained overlays staying aligned with the generated component files.

## Workspace Map

- `ldsg-components/`: user-facing skill plus the local component corpus
- `ldsg-components-sync/`: refresh and normalization workflow for the live LDSG site
- `tests/`: Node-based regression checks for the sync pipeline and repo documentation

## Native Platform Support Contract

- iOS UIKit / SwiftUI, Android View/XML / Jetpack Compose, and Flutter are supported as translation and review targets.
- The source of truth is still the LDSG component reference: `Anatomy`, `States`, `Behavior`, `Usage`, `Design Specs`, and `Do / Don't`.
- `ldsg-components/references/platform-translation-guide.md` is the hand-maintained bridge from LDSG rules to native platform primitives and review checklists.
- Do not imply that the corpus contains platform-specific code samples unless the source page actually provides them.

## Files To Update When Platform Support Changes

- `README.md`
- `ldsg-components/SKILL.md`
- `ldsg-components/agents/openai.yaml`
- `ldsg-components/references/platform-translation-guide.md`
- `ldsg-components/references/inventory.md`
- `ldsg-components/references/decision-matrix.md`
- `ldsg-components-sync/SKILL.md`
- `ldsg-components-sync/references/refresh-checklist.md`

## Refresh Workflow

1. Run `node ./ldsg-components-sync/scripts/fetch-ldsg-components.mjs`.
2. Run `node ./tests/ldsg-components-sync.test.mjs`.
3. The same `node ./tests/ldsg-components-sync.test.mjs` run now also verifies the repo's platform-support docs and metadata.
4. Spot-check the platform-sensitive references listed below.
5. If source guidance changed, update the hand-maintained overlays in the same change.
6. Review the final diff so regenerated markdown and manual documentation stay consistent.

## Platform-Sensitive References To Revisit

- `ldsg-components/references/buttons/action-button.md`
- `ldsg-components/references/contents/image-grid.md`
- `ldsg-components/references/contents/skeleton.md`
- `ldsg-components/references/contents/video-player.md`
- `ldsg-components/references/navigations/footer.md`
- `ldsg-components/references/navigations/top-navigation.md`
- `ldsg-components/references/overlays/bottom-sheet.md`
- `ldsg-components/references/overlays/popup.md`
- `ldsg-components/references/overlays/snackbar.md`

## Release Checks

- Links in `README.md` and both `SKILL.md` files still resolve.
- The platform guide still reflects the current corpus.
- `ldsg-components/agents/openai.yaml` still advertises iOS, Android, and Flutter support clearly enough for discovery.
- No generated reference accidentally lost a critical LIFF, safe-area, OS-difference, or mobile-only note.
