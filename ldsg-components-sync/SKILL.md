---
name: ldsg-components-sync
description: Refresh the local LDSG component corpus from the live LINE design system site. Use when Codex needs to re-fetch LDSG component page-data, regenerate the sibling `ldsg-components` references, detect source-shape changes, or repair stale extracted LDSG docs.
---

# LDSG Components Sync

## Overview

Use this skill to refresh the local LDSG component corpus from the live LINE design system site and regenerate the sibling `ldsg-components/references` tree.

## Runtime

Prefer the cross-platform Node.js scripts.

- Primary: `scripts/fetch-ldsg-components.mjs`
- Primary: `scripts/normalize-ldsg-components.mjs`
- Legacy Windows path: `*.ps1`

## Workflow

1. Run `node ./ldsg-components-sync/scripts/fetch-ldsg-components.mjs` to fetch the live Gatsby `page-data.json` payloads into `.omx/ldsg-components-sync/raw` and regenerate `../ldsg-components/references`.
2. Run `node ./tests/ldsg-components-sync.test.mjs` before and after changes to the normalizer. The same test file now also checks the repo's platform-support docs and metadata.
3. Spot-check generated references for representative platform-sensitive cases:
   - `buttons/action-button.md`
   - `navigations/top-navigation.md`
   - `overlays/bottom-sheet.md`
   - `overlays/popup.md`
   - `contents/video-player.md`
4. Re-read `../ldsg-components/references/platform-translation-guide.md` and confirm the hand-maintained platform notes still match the refreshed corpus.
5. If the live site shape changes, update the normalizer and `references/source-schema.md` together.

## What This Skill Owns

- `scripts/fetch-ldsg-components.mjs`: cross-platform live fetch orchestration.
- `scripts/normalize-ldsg-components.mjs`: cross-platform HTML and JSON normalization into local markdown.
- `references/source-schema.md`: current source shape notes.
- `references/refresh-checklist.md`: refresh verification checklist.

## Notes

- This skill assumes the current workspace layout has sibling directories named `ldsg-components` and `ldsg-components-sync`.
- Network access is required for refresh.
- `top-navigation` depends on one linked system page and `bottom-sheet` uses connector blocks; both are treated as explicit exceptions during normalization.
- `type_simulator` connector payloads are also normalized, so generated markdown should not emit `Unsupported connector type` for those pages.
- The generated corpus is still source-first. If refresh changes mobile-only, LIFF, safe-area, or OS-difference guidance, update `../README.md`, `../MAINTAINER.md`, and `../ldsg-components/references/platform-translation-guide.md` in the same change.
