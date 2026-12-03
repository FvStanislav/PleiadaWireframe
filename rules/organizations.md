# Counterparty Account Rules

## Account and users

- `BR-ORG-001` — The root is a counterparty account representing an organization. It owns employee access, legal entities, campaigns, placements, conversations, transactions and documents.
- `BR-ORG-002` — The head account has an ordinary email/password login. Employee accounts have their own logins and operate in the same business cabinet with assigned rights. The wireframe displays the head email and employee identity; real login is out of scope.
- `BR-ORG-003` — Employees and legal entities are parallel branches. Adding either does not create an independent business cabinet or an employee balance. Work remains with the account when staff changes.
- `BR-ORG-004` — General workspace permissions are **Управление РК**, **Отчёты**, **Деньги**, **Документы**; individual campaigns have separate grants. These are configuration records, not production enforcement.
- `BR-ORG-005` — The account owner manages the current demo account. Contacts list their participating employees; staff chat-history access and contact membership are separate settings. In the demo the owner can access all account contacts.

## Legal context

- `BR-ORG-006` — The persistent header selector chooses the current legal entity within the account. Its balance, contract, transactions and documents form the current financial context.
- `BR-ORG-007` — Switching legal entities does not reassign existing campaigns, placements, operations or documents. Campaign/request details show their bound entity, contract and balance, including a mismatch notice and an explicit switch action when needed.
- `BR-ORG-008` — New campaign drafts use the currently selected legal entity. In-session draft fields survive header switching. The wizard remains a fixed UX simulation and does not create persistent campaigns.
- `BR-ORG-009` — Legal entities have their own fixture balances, contracts, operations and documents. The billing page displays only the selected entity's records. Adding a legal entity starts an empty fixture with zero balance, not another account.

## Funding, reporting and refunds

- `BR-ORG-015` — Legal entities are registered under the counterparty account together with their contract. Reporting and crediting of funds are attributed to that legal entity/contract within the account.
- `BR-ORG-016` — A refund can return funds only to the same legal entity and the same bank account from which the funds were received. Another entity or a freely entered destination account cannot replace the original funding source.
- `BR-ORG-017` — Funding records must retain the originating legal entity, bank account and contract; refunds must remain linked to the source funding records. Allocation among multiple deposits, partial refunds and available refundable amounts are not yet specified.

## Agency clients

- `BR-ORG-018` — The platform supports an agency workflow: the agency brings and maintains end advertisers within its own counterparty account. An end advertiser does not require an independent platform account merely to be represented by the agency.
- `BR-ORG-019` — The agency's own contracting legal entities and its end-advertiser/client records are separate lists. Adding an end advertiser does not add an agency-owned legal entity or create a funding balance for the client.
- `BR-ORG-020` — An agency campaign identifies its end advertiser separately from the legal entity/contract used for the agency's financial relationship with Pleiada. Required client-card fields and external client access are not specified by this decision.

## Contacts for communication

- `BR-ORG-010` — Each account starts with a general contact covering the organization. Additional named contacts can represent legal entities, groups of publisher channels and teams of employees.
- `BR-ORG-011` — A contact has a name, participating employees, and optional legal-entity/channel scope. An empty scope means no restriction. The general contact remains available across the account's legal entities/channels.
- `BR-ORG-012` — The account can use one contact for all work or multiple contacts where separate communication is needed. A contact has no independent balance or documents.
- `BR-ORG-013` — Before entering a placement conversation, the user can choose only their own applicable contact. If only one own contact is available, **Связаться** opens directly. The counterpart’s contacts are private and selected internally, not by the initiator.
- `BR-ORG-014` — Switching the financial legal context does not itself split a chat. The organization conversation is viewed through the current side’s private contact; the counterpart’s partition is not exposed.

## Wireframe scope

All settings, selections, financial values, file metadata and messages are browser-session fixtures. Authentication, real permissions, invitations, file upload, settlement and document generation are not implemented. Fixture matching illustrates contact applicability; production precedence for overlapping contact scopes remains unspecified. Existing conversation histories are preserved when contact settings or placement contact choices change; no automatic history merge is implemented. Historical message links remain accessible as record references.

Contact names, membership and partition settings are private to the owning account. The counterparty sees the organization identity, not internal contact names or choices. Different private groups on one side do not force the other side to maintain separate visible contacts or duplicate organization entries.
