# Organization Rules

- `BR-ORG-001` — An organization is the working unit containing user accounts, access grants and legal entities. It is distinct from any individual legal entity.
- `BR-ORG-002` — An organization can contain multiple legal entities; they do not split the organization's conversations into separate chats.
- `BR-ORG-003` — User accounts can be created within the organization and their access can be configured individually.
- `BR-ORG-004` — General organization-workspace permissions are **Управление РК**, **Отчёты**, **Деньги**, **Документы**. “Project-level” means these general workspace rights, not a separate project entity.
- `BR-ORG-005` — Access to individual campaigns can be enabled or disabled for each user. The editor lists the organization's mock campaigns.
- `BR-ORG-006` — **Доступ к истории чата** is a separately configurable user permission.
- `BR-ORG-007` — Counterparty communication is between organizations. Employees participate on behalf of their organization; legal-entity count does not determine conversation count.
- `BR-ORG-008` — In the wireframe, **Профиль и организации** supports creating/switching organizations, creating user records, editing grants and adding named legal entities. Changes live only in browser-session memory. Account provisioning, authentication, invitations and real permission enforcement are not implemented.

The intersection of campaign grants with reports, money, documents and historical chat visibility is not yet specified. No role hierarchy, administrator privileges, read/write distinction, automatic access to future campaigns, legal-entity-specific grants or history cutoff is inferred.
