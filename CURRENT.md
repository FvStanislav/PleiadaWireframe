# Current State

Prototype version: `0.1.0`

## Current area

Advertiser campaigns and their placements.

## Current task

Campaign creation no longer asks for a specific platform or additional options. Those choices belong elsewhere; that interface is not yet defined.

## Last accepted state

- Creation step 1 contains name, content format, placement formats, budget and date range.

- Campaign management displays all placements immediately, without channel grouping or expansion. Each row retains channel, cost, status, contact, placement chat, creative and cancellation actions.
- Campaign cards show placement counts and placement-status summaries.
- Creation step 3 is **Размещения**, with **Добавить в РК / Добавлено в РК** selection controls.
- **Добавить размещения** opens media selection and returns to the same campaign after creative upload. The existing fixed mock list is not persisted or recalculated.
- Campaign groups, trash, creative library, publisher requests/calendar, shared chats and empty statistics pages remain available.
- GitHub Pages publishes `prototype/` at `https://fvstanislav.github.io/PleiadaWireframe/`.

## Read for current work

- `rules/campaigns.md`
- `rules/placements.md`
- `rules/formats.md`
- `prototype/app.js`
- `prototype/mock-data.js`
- `prototype/campaign-list.js`
- `prototype/management.js`
- `prototype/placements.js`
- `prototype/chats.js`

## Prototype entry

`prototype/index.html`

Replace stale current-state information when work moves to another area. Git history is the log.
