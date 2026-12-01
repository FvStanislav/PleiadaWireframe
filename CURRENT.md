# Current State

Prototype version: `0.1.0`

## Current area

Advertiser campaigns and their placements.

## Current task

Step 2 adds placement-price range and multiple platforms appropriate to the content format; outdoor has no platform field. Step 3 has a left planning basket, editable assigned budget, totals and automatic selection beside the matching catalog.

## Last accepted state

- Creation step 1 keeps name, content format, placement formats, budget and dates; additional options remain elsewhere.
- Step 2 preserves target filters and adds **Платформы** and **Стоимость размещения**.
- Step 3 uses **В корзину / В корзине**, supports basket removal and updates selected cost and remaining budget.
- Automatic selection illustrates matching targets, platforms and price within the remaining budget, adding to manual selections. Fixed fixture checks and relevance ordering demonstrate UX; no production optimizer is specified.
- Campaign management retains one flat placement list, with chats, creatives and cancellation actions. No intermediate purchasing containers are present.
- Campaign groups/trash, creative library, publisher requests/calendar, shared chats and empty statistics pages remain available.
- GitHub Pages publishes `prototype/` at `https://fvstanislav.github.io/PleiadaWireframe/`.

## Read for current work

- `rules/campaigns.md`
- `rules/media.md`
- `rules/placements.md`
- `rules/formats.md`
- `prototype/app.js`
- `prototype/mock-data.js`
- `prototype/placements.js`
- `prototype/placements.css`

## Prototype entry

`prototype/index.html`

Replace stale current-state information when work moves to another area. Git history is the log.
