# Common Rules

## Workspaces

Pleiada currently has two separate interface workspaces: advertiser and publisher. They share the prototype shell but have different top-level navigation and content.

- `BR-COM-001` — The advertiser workspace top-level navigation consists of **Статистика**, **Рекламные кампании**, **Медиатека**, **Отчеты**, **Чаты**, **Аккаунт организации**, **Платежи и документы**, **Помощь**.
- `BR-COM-002` — **Рекламные кампании** is the advertiser workspace's main campaign list.
- `BR-COM-003` — **Отчеты** provides advertiser reporting.
- `BR-COM-004` — **Аккаунт организации** manages organizations, their users, access grants and legal entities; see `rules/organizations.md`.
- `BR-COM-005` — **Платежи и документы** displays the currently selected legal entity’s fixture balance, contract, transactions and documents. A persistent selector next to the balance in the sidebar changes the legal context in both workspaces.
- `BR-COM-006` — **Помощь** provides documentation and support.
- `BR-COM-007` — The main navigation displays the counterparty account name, the current employee and a mock balance.
- `BR-COM-008` — A small low-emphasis **Кабинет паблишера** control is shown in the top bar of the advertiser workspace.
- `BR-COM-009` — **Кабинет паблишера** switches the prototype into a separate publisher workspace intended for media representatives.
- `BR-COM-010` — The publisher workspace navigation consists of **Статистика**, **Заявки**, **Календарь**, **Чаты**, **Управление каналами**, **Аккаунт организации**, **Платежи и документы**, **Помощь**.
- `BR-COM-011` — The publisher workspace opens on **Заявки** by default.
- `BR-COM-012` — **Заявки**, **Календарь**, **Чаты** and **Аккаунт организации** are defined publisher screens; the remaining publisher sections stay as placeholders until their individual flows are explicitly defined.
- `BR-COM-013` — In publisher mode, the top-bar switch becomes **Кабинет рекламодателя** and returns to the advertiser workspace.

- `BR-COM-014` — **Статистика** is the first navigation item in both workspaces. Advertiser statistics presents a campaign-results dashboard with filters and format-specific metrics; publisher statistics remains a placeholder. See `rules/statistics.md`.

Publisher request and calendar behavior is defined in `rules/publisher.md`. Shared advertiser/publisher chat behavior is defined in `rules/chats.md`.

Prototype nickname, balance and placeholder content are mock data and are not product business rules.
