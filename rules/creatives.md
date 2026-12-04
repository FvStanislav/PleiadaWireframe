# Creative Rules

## Upload

- `BR-CRV-001` — Step 4 is **Загрузка креатива** and remains optional.
- `BR-CRV-002` — Step 4 and the campaign creative library each contain one shared upload area, regardless of the number of placement formats. There are no separate upload controls per format.
- `BR-CRV-003` — The upload context comes from the campaign content format and placement settings. It is displayed as read-only information, without asking the user to select a format again. Media file type is inferred from the file metadata/extension in the demo; real processing and requirements validation are out of scope.
- `BR-CRV-004` — The shared input supports multiple files and drag-and-drop. Selected files are represented as campaign-scoped cards in session memory; step 4 also lists selected file names and supports removing unassigned selections. Navigation retains these selections. No file is actually uploaded.
- `BR-CRV-009` — **Пропустить → Креативы** and **Перейти к креативам** both open the creative library, preserving files already selected. Uploading does not automatically assign a creative to placements.

## Creative library

- `BR-CRV-005` — Campaign management has a **Креативы** action opening the campaign creative library.
- `BR-CRV-006` — The library contains a single upload area and creative cards. Files and placement assignments belong to the current campaign and do not leak to other campaigns.
- `BR-CRV-007` — Cards show file name, media type, resolution, file format, size and video duration when available. Mock cards have fixed metadata; newly selected files show unknown dimensions instead of fabricated measurements.
- `BR-CRV-008` — The library has a back action to campaign management.

## Placement assignments

- `BR-CRV-010` — Each card contains a **Размещения** dropdown with multiple checkboxes. It shows the placements currently using that creative, channel, placement status and current creative/moderation state. Changes are applied explicitly or discarded with **Отмена**; merely checking boxes or closing the dropdown does not save them.
- `BR-CRV-011` — One creative may be assigned to multiple placements. Each placement has one current creative; selecting it for a different creative is a replacement, not an additional assignment.
- `BR-CRV-012` — Before replacing another creative, show the affected placements and previous/new file names. Only explicit confirmation applies the changes. Cancelling leaves all assignments and moderation states unchanged; batch changes are atomic in the UX demo.
- `BR-CRV-013` — After a confirmed replacement, the new creative is **На модерации** in each affected placement. New assignments also enter this state. Moderation is placement-specific: it does not mark the library file globally or reset unrelated placements. Unchanged assignments retain their existing moderation state. Placement lifecycle statuses remain separate.
- `BR-CRV-014` — A card with zero placement assignments displays a warning that it is not used in any placement. Replacing a file in its last placement immediately shows that warning on the old file.
- `BR-CRV-015` — Deselecting a placement removes this creative from it. The confirmation identifies placements that will be left without a creative. It does not silently select a replacement.
- `BR-CRV-016` — Campaign placement rows show their current creative and its moderation status; the positive moderation indicator appears only for that assignment's approved state. The placement action opens the right-side creative selection drawer described below.

## Selection from a placement

- `BR-CRV-017` — The placement **Креатив** action opens a compact right-side drawer over campaign management. It keeps the placement/channel and campaign content format visible and shows the current creative and moderation state.
- `BR-CRV-018` — The drawer provides one file upload/drop area and a searchable single-choice list of creatives already uploaded to the current campaign. A new upload is saved to that campaign's library and preselected, but is not assigned until **Применить** and any replacement confirmation.
- `BR-CRV-019` — Applying changes only the opened placement. Other placements using either the new or previous file retain their assignments and moderation states. Replacements use the same explicit old/new confirmation as the library and enter placement-specific moderation.
- `BR-CRV-020` — Closing the drawer, **Отмена**, backdrop or Escape discards the uncommitted placement selection. Files already uploaded remain in the campaign's library. Focus returns to the placement action. Applying closes the drawer and refreshes the placement row.

A cross-campaign media library is a proposal under discussion, not implemented or accepted by this iteration. Drawer choices remain campaign-scoped.

All metadata, assignments and moderation changes are session-only UX fixtures. Real storage, media analysis, token generation, moderation review and publication are not implemented.
