# Counterparty Account and Organization Rules

- `BR-ORG-001` — The root is a counterparty account representing an organization. All work belongs to this account: employee user accounts and grants, legal entities, campaigns, placements, conversations, transactions and documents. It is distinct from an employee login and from an individual legal entity.
- `BR-ORG-002` — An organization can contain multiple legal entities; they do not split the organization's conversations into separate chats.
- `BR-ORG-003` — Employee user accounts can be created under the root counterparty account and their access configured individually. Employees access the existing account; they do not get independent business cabinets or balances.
- `BR-ORG-004` — General organization-workspace permissions are **Управление РК**, **Отчёты**, **Деньги**, **Документы**. “Project-level” means these general workspace rights, not a separate project entity.
- `BR-ORG-005` — Access to individual campaigns can be enabled or disabled for each user. The editor lists the organization's mock campaigns.
- `BR-ORG-006` — **Доступ к истории чата** is a separately configurable user permission.
- `BR-ORG-007` — Counterparty communication is between organizations. Employees participate on behalf of their organization; legal-entity count does not determine conversation count.
- `BR-ORG-008` — In the wireframe, **Аккаунт организации** opens the current root account directly. It supports employee accounts, editing grants and adding named legal entities. There is no create/switch-organization flow inside a personal profile. Links lead to the account’s campaigns/requests, chats and payments/documents sections; the last section remains an existing placeholder. Changes live only in browser-session memory. Account provisioning, authentication, invitations and real permission enforcement are not implemented.

The intersection of campaign grants with reports, money, documents and historical chat visibility is not yet specified. No role hierarchy, administrator privileges, read/write distinction, automatic access to future campaigns, legal-entity-specific grants or history cutoff is inferred.

The root account anchors the work; legal entities are parallel to employees, not parents of employee accounts. Adding a legal entity does not require opening another business account. Transaction settlement rules, contractual balances and allocation of transactions among legal entities remain unspecified by this structural decision.
