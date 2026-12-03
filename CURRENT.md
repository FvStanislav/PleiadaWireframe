# Current State

Prototype version: `0.1.0`

## Current area

Organizations, user access and organization-to-organization communication.

## Current task

Funding invoices, source-bound refund requests and agency-owned end advertisers are now represented in UI. Billing keeps the payment legal entity/contract separate from campaign end advertisers. Client cards can be created from the account or inline in campaign step 1.

## Last accepted state

- Funding invoices appear as awaiting payment without crediting the balance. Confirmed receipt fixtures store the original payer/bank account; refund requests have fixed destinations and source-specific demo caps. No real payment/refund processing occurs.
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
