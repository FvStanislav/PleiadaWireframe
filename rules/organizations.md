# Counterparty Account Rules

## Account and users

- `BR-ORG-001` — The root is a counterparty account representing an organization. It owns employee access, legal entities, campaigns, placements, conversations, transactions and documents.
- `BR-ORG-002` — The head account has an ordinary email/password login. Employee accounts have their own logins and operate in the same business cabinet with assigned rights. The wireframe displays the head email and employee identity; real login is out of scope.
- `BR-ORG-003` — Employees and legal entities are parallel branches. Adding either does not create an independent business cabinet or an employee balance. Work remains with the account when staff changes.
- `BR-ORG-004` — General workspace permissions are **Управление РК**, **Отчёты**, **Деньги**, **Документы**; individual campaigns have separate grants. These are configuration records, not production enforcement.
- `BR-ORG-005` — The account owner manages the current demo account. Contacts list their participating employees; staff chat-history access and contact membership are separate settings. In the demo the owner can access all account contacts.

## Legal context

- `BR-ORG-006` — The persistent selector next to the balance in the sidebar chooses the current legal entity within the account. Its balance, contract, transactions and documents form the current financial context.
- `BR-ORG-007` — Switching legal entities does not reassign existing campaigns, placements, operations or documents. Campaign/request details show their bound entity, contract and balance, including a mismatch notice and an explicit switch action when needed.
- `BR-ORG-008` — New campaign drafts use the currently selected legal entity. In-session draft fields survive legal-entity switching. The wizard remains a fixed UX simulation and does not create persistent campaigns.
- `BR-ORG-009` — Legal entities have their own fixture balances, contracts, operations and documents. The billing page displays only the selected entity's records. Adding a legal entity starts an empty fixture with zero balance, not another account.

## Funding, reporting and refunds

- `BR-ORG-015` — Legal entities are registered under the counterparty account together with their contract. Reporting and crediting of funds are attributed to that legal entity/contract within the account.
- `BR-ORG-016` — A refund can return funds only to the same legal entity and the same bank account from which the funds were received. Another entity or a freely entered destination account cannot replace the original funding source.
- `BR-ORG-017` — Funding records retain the originating legal entity, bank account and contract for reconciliation and refunds. Allocation and refund-processing details remain unspecified; no payment-by-payment reversal flow is provided.

## Agency clients

- `BR-ORG-018` — The platform supports an agency workflow: the agency brings and maintains end advertisers within its own counterparty account. An end advertiser does not require an independent platform account merely to be represented by the agency.
- `BR-ORG-019` — The agency's own contracting legal entities and its end-advertiser/client records are separate lists. Adding an end advertiser does not add an agency-owned legal entity or create a funding balance for the client.
- `BR-ORG-020` — An agency campaign identifies its end advertiser separately from the legal entity/contract used for the agency's financial relationship with Pleiada. Client records and end advertisers are distinct: a direct client can be the advertiser or an intermediary ordering for one or more advertisers. External client access is not specified.

## Funding and agency UI

- `BR-ORG-021` — **Пополнить баланс** requests a funding invoice for the selected agency legal entity/contract and amount. The invoice appears in that entity's documents as **Ожидает оплаты**; generating it does not credit the balance or invent a bank receipt.
- `BR-ORG-022` — **Зачисленные пополнения** shows confirmed receipt fixtures, including payer, contract, originating bank account and amount. Receipts have no refund/cancellation buttons or refundable-amount prompts.
- `BR-ORG-023` — A refund requires a written statement. It is not a standard in-product action for cancelling an individual payment: there is no refund request form, payment-level reversal button or refund-request dashboard. Billing contains only a neutral explanatory note. Statement format, submission channel and processing are not yet specified.
- `BR-ORG-024` — **Клиенты агентства** is accessible from the account page. Users can create/edit client cards, view linked campaigns, placement expenses, results and reporting readiness without creating legal entities, logins or balances. The list is account-wide and remains the same across payment legal-entity switches.
- `BR-ORG-025` — Campaign step 1 offers **Для своей организации / Для клиента агентства**. Client mode selects the agency client and optionally a saved placement-data scheme for the selected payment legal entity. A scheme identifies the end advertiser and required contract references; see `rules/contracts.md`. Inline client/scheme/advertiser creation is available. The wizard cannot advance in client mode without a client, but missing scheme data does not prevent planning placements. Self mode clears all agency selections. Existing campaign details show the agency client, end advertiser and data readiness separately from the payment legal entity.
- `BR-ORG-026` — Adding a payment legal entity uses a form with name, INN, contract number and date. Name and contract are required for the UX demo; no real contract execution or verification occurs.

- `BR-ORG-027` — A client may be created with only a working name and completed later. If the client is also the end advertiser, creation can add the corresponding advertiser card. Existing advertiser cards can be reused across clients. Editing one card does not implicitly rewrite another.
- `BR-ORG-028` — The client page has campaigns/results, placement-data and reporting views. These views are account-wide; switching the financial legal entity does not hide clients or reassign their existing campaigns. Campaign data selection uses only schemes matching the selected payment legal entity; changing that entity clears a mismatched draft scheme.

## Contacts for communication

- `BR-ORG-010` — Each account starts with a general contact covering the organization. Additional named contacts can represent legal entities, groups of publisher channels and teams of employees.
- `BR-ORG-011` — A contact has a name, participating employees, and optional legal-entity/channel scope. An empty scope means no restriction. The general contact remains available across the account's legal entities/channels.
- `BR-ORG-012` — The account can use one contact for all work or multiple contacts where separate communication is needed. A contact has no independent balance or documents.
- `BR-ORG-013` — Before entering a placement conversation, the user can choose only their own applicable contact. If only one own contact is available, **Связаться** opens directly. The counterpart’s contacts are private and selected internally, not by the initiator.
- `BR-ORG-014` — Switching the financial legal context does not itself split a chat. The organization conversation is viewed through the current side’s private contact; the counterpart’s partition is not exposed.

## Wireframe scope

All settings, selections, financial values, file metadata and messages are browser-session fixtures. Authentication, real permissions, invitations, file upload, settlement and document generation are not implemented. Fixture matching illustrates contact applicability; production precedence for overlapping contact scopes remains unspecified. Existing conversation histories are preserved when contact settings or placement contact choices change; no automatic history merge is implemented. Historical message links remain accessible as record references.

Contact names, membership and partition settings are private to the owning account. The counterparty sees the organization identity, not internal contact names or choices. Different private groups on one side do not force the other side to maintain separate visible contacts or duplicate organization entries.
