# Current State

Prototype version: `0.1.0`

## Current area and task

Advertiser **Статистика**: campaign-results dashboard with format tabs, advertiser/campaign/platform/placement/date/status filters, KPI tiles, result-by-placement-date chart, execution status, ranking and sortable placement table with a detail drawer. Format-specific fixed fixture data; no live collection or owner-only metrics. Publisher screen unchanged.

## Accepted state

- Organization media library stores files once; campaign creative references and placement moderation remain independent. Reuse across campaigns, advertiser filter and upload/replacement flows preserved.
- Agency clients and end advertisers remain separate from agency-owned payment entities, logins and balances; reusable reporting schemes and optional planning setup remain.
- No splits, open-ended RKs with creation dates/content format, flat placement lists, optional creative upload. Own contacts stay private.
- Sidebar payment entity remains next to its balance; invoice requests do not credit it; refunds use a written statement.
- All data and edits are session fixtures. No real API, ORD submission or legal verification.
- Live preview: https://fvstanislav.github.io/PleiadaWireframe/

## Read for current work

- `rules/statistics.md`, `rules/common.md`, `rules/formats.md`
- `prototype/statistics.js`, `prototype/statistics.css`, `prototype/app.js`, `prototype/index.html`
