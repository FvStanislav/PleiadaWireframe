# Current State

Prototype version: `0.1.0`

## Current area and task

Agency clients and minimal placement/reporting data. The agency client may be an advertiser or an intermediary. Client cards show related campaigns, expenses, results, reusable data schemes and client reporting status.

## Accepted state

- Agency clients and end advertisers are separate from agency-owned payment legal entities, logins and balances. Quick client creation needs only a name; additional data can follow.
- Schemes link the client, advertiser, initial agreement/executor and payment entity. A long chain adds only immediate-client agreement data. The Pleiada agreement is reused from the own legal entity. No standard uploads of third-party contracts or acts.
- Campaign step 1 selects self/client and a reusable scheme for the selected payment entity. Schemes are optional during planning; incomplete readiness remains visible. Existing campaign details link to the client and reporting.
- Client reporting is either handled independently by the agency or via Pleiada using metadata. Fixed submitted records and editable draft records illustrate statuses; no real ORD submission or legal verification occurs.
- Existing campaign behavior remains: no splits, open-ended RKs with creation dates/content format, flat placement lists, optional creative upload. Own contacts stay private.
- Sidebar payment entity remains next to its balance. Invoice requests do not credit it; refunds use a written statement, with no payment reversal controls.
- All data and edits are session fixtures. Final required reporting fields depend on the ORD and contractual role.
- Live preview: https://fvstanislav.github.io/PleiadaWireframe/

## Read for current work

- `rules/organizations.md`, `rules/contracts.md`, `rules/campaigns.md`
- `prototype/agency-clients.js`, `prototype/funding-clients.js`
- `prototype/account-context.js`, `prototype/management.js`
- `prototype/organizations.css`, `prototype/app.js`
