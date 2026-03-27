# Refresh Checklist

1. Run `node ./ldsg-components-sync/scripts/fetch-ldsg-components.mjs`.
2. Confirm the script refreshed `.omx/ldsg-components-sync/raw` and `../ldsg-components/references`.
3. Run `node ./tests/ldsg-components-sync.test.mjs`.
4. Confirm `ldsg-components/references/inventory.md` still lists the live families and component count from the fresh overview payload.
5. Spot-check platform-sensitive references:
   - `references/buttons/action-button.md`
   - `references/navigations/top-navigation.md`
   - `references/overlays/bottom-sheet.md`
   - `references/overlays/popup.md`
   - `references/contents/video-player.md`
6. Re-read `../ldsg-components/references/platform-translation-guide.md` and confirm the manual platform notes still match the refreshed corpus.
7. If a page disappears or a new page appears, update the umbrella skill references, the platform guide, and this checklist.
8. If the JSON shape changes, update `references/source-schema.md` in the same change.
9. Confirm generated references no longer contain broken internal LDSG relative links; they should resolve either to the LIFF exception note or to absolute live LDSG URLs.
