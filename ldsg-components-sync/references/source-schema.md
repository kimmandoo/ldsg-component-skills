# Source Schema

The live LDSG component corpus is sourced from Gatsby `page-data.json` payloads.

## Overview Endpoint

- URL: `https://designsystem.line.me/page-data/LDSG/components/page-data.json`
- Key path: `result.data.enStrapiOverviewData.content_card_i18n`
- Current live refresh result in this workspace: 34 overview items across `buttons`, `contents`, `indicators`, `inputs`, `navigations`, and `overlays`
- Important fields per item:
  - `title`
  - `description`
  - `order`
  - `link`

## Detail Endpoint

For each overview link like `/LDSG/components/buttons/action-button-en`, fetch:

- `https://designsystem.line.me/page-data/LDSG/components/buttons/action-button-en/page-data.json`

Important key paths:

- `result.pageContext.data`
- `result.pageContext.data.dynamic`
- `result.pageContext.standaloneComponents`
- `result.codeTabData.codeTabs`

## Dynamic Block Types Seen So Far

- `page-content.page-content`
- `common-resource.do-dont-wrapper`
- `common-resource.connector`
- `page-content.code-tab-wrapper`

## Known Exceptions

- `top-navigation` links to `/LDSG/components/systems/liff-view-en`
- `bottom-sheet` uses `common-resource.connector` blocks that resolve through `standaloneComponents`

## Connector Mapping

- `type_simulator_1_level` -> `typeSimulator1Levels`
- `type_simulator_3_level` -> `typeSimulator3Levels`
- `type_simulator_4_level` -> `typeSimulator4Levels`
- `type_simulator_fab` -> `typeSimulatorFabs`
- `type_simulator` -> `typeSimulators`
- `tab_wrapper` -> `tabWrappers`

## Link Rewriting Rules

- `/LDSG/components/systems/liff-view-en` -> local exception note `../exceptions/top-navigation-liff.md`
- Other internal LDSG links under `/LDSG/...` -> absolute live URL on `https://designsystem.line.me`

This keeps generated markdown aligned with the live LDSG site without leaving broken relative links in the local corpus.
