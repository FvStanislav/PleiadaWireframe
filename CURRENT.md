# Current State

Prototype version: `0.1.0`

## Current area

Organizations, user access and organization-to-organization communication.

## Current task

The head counterparty account has employee logins and legal entities as parallel branches. Header legal selection changes fixture balance, contract, transactions and documents. Existing campaigns/requests retain their bound legal entity and show context/mismatch. Contacts can cover all work or be scoped to legal entities/channels/teams; contact names and selection are private to each side. The chat list groups by counterpart organization; a private own-contact selector combines routes across hidden remote groups.

## Last accepted state

- Funding/refund and agency-client rules are recorded in `rules/organizations.md`. Refunds to the original legal entity/bank account and end-advertiser cards under the agency account are not yet represented in UI; existing legal balances/documents remain fixtures.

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
- `prototype/organizations.js`
- `prototype/account-context.js`
- `prototype/organizations.css`
- `prototype/chats.js`
- `prototype/management.js`
- `prototype/publisher.js`

## Prototype entry

`prototype/index.html`

Replace stale current-state information when work moves to another area. Git history is the log.
