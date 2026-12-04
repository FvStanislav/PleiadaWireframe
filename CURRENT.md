# Current State

Prototype version: `0.1.0`

## Current area

Organizations, user access and organization-to-organization communication.

## Current task

Campaign cards display their own bound legal entity in small text. Legal-entity selection sits immediately above the balance in both workspaces. Refund buttons/forms, per-receipt refund amounts and refund-request panels have been removed: refunds require a written statement; billing retains only a neutral note and the original funding records.

## Last accepted state

- Funding invoices appear as awaiting payment without crediting the balance. Confirmed receipt fixtures store the original payer/bank account; refunds require a written statement, without a standard product action or per-payment cancellation UI. No real payment processing occurs.
- End advertisers are agency-account client cards, separate from own legal entities. Campaigns select self/client and show end advertiser separately from the payment entity.

- Creation step 1 keeps name, content format, placement formats, budget and dates; additional options remain elsewhere.
- Step 2 preserves target filters and adds **Платформы** and **Стоимость размещения**.
- Step 3 uses **В корзину / В корзине**, supports basket removal and updates selected cost and remaining budget.
- Automatic selection illustrates matching targets, platforms and price within the remaining budget, adding to manual selections. Fixed fixture checks and relevance ordering demonstrate UX; no production optimizer is specified.
- Campaign management retains one flat placement list, with chats, creatives and cancellation actions. No intermediate purchasing containers are present.
- Campaign groups/trash, creative library, publisher requests/calendar, shared chats and empty statistics pages remain available.
- GitHub Pages publishes `prototype/` at `https://fvstanislav.github.io/PleiadaWireframe/`.

## Read for current work

- `rules/organizations.md`
- `rules/chats.md`
- `rules/common.md`
- `prototype/funding-clients.js`
- `prototype/app.js`
- `prototype/organizations.js`
- `prototype/account-context.js`
- `prototype/organizations.css`
- `prototype/chats.js`
- `prototype/management.js`
- `prototype/publisher.js`

## Prototype entry

`prototype/index.html`

Replace stale current-state information when work moves to another area. Git history is the log.
