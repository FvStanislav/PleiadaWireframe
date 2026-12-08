# Current State

Prototype version: `0.1.0`

## Current area and task

Advertiser **Статистика**: compact format-specific dashboards using documented public Telegram and per-video YouTube counters, Telegram calendar snapshots and optional own link tracking. VK/MAX/TikTok show no unsupported counters. Outdoor uses one schematic map and address-program table; no assumed OTS or play logs. No plan/actual, benchmarks, galleries or synthetic presence KPIs. Fixed fixtures only; publisher screen unchanged.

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
