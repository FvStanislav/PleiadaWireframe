# Campaign Rules

## Campaign list and creation

- `BR-CAM-001` — **Рекламные кампании** is the main list of advertising campaigns.
- `BR-CAM-002` — The campaign list has a **Создать** action for starting a new advertising campaign.
- `BR-CAM-003` — The **Создать** action opens a separate campaign creation flow.
- `BR-CAM-004` — Campaign creation is a multi-step flow with separate pages and **Назад / Далее** navigation.
- `BR-CAM-005` — Step 1 is **Параметры РК** and contains: **Название**, **Формат контента**, **Форматы размещения**, **Бюджет**, and **Для кого закупаем рекламу** (self or agency client). Client mode adds agency-client selection, reusable placement-data selection (including the end advertiser) and inline creation; see `rules/organizations.md` and `rules/contracts.md`.
- `BR-CAM-006` — **Формат контента** is a single-choice field.
- `BR-CAM-007` — Digital РК uses one required platform on step 1 and an optional maximum forecast CPM. Adding placements keeps that platform. Outdoor has no platform picker.
- `BR-CAM-008` — **Форматы размещения** is a multi-select dropdown whose available values depend on the selected content format.
- `BR-CAM-009` — Additional options are not selected during campaign creation. Their selection belongs elsewhere; that interface is not yet defined.
- `BR-CAM-010` — **Бюджет** is a monetary field.
- `BR-CAM-011` — Campaigns are open-ended containers with no scheduled date range or expiration date. Creation records a non-editable creation date; placement dates remain attributes of individual placements.
- `BR-CAM-012` — Changing **Формат контента** resets the selected placement formats because their available values depend on the content format.
- `BR-CAM-013` — Step 2 is **Подбор медиа**. Its media-selection fields and constraints are defined in `rules/media.md`.
- `BR-CAM-014` — **Назад** from step 2 returns to step 1 while preserving the current in-session prototype state.
- `BR-CAM-015` — Step 3 is **Размещения**. Its placement-card content and inclusion behavior are defined in `rules/placements.md`.
- `BR-CAM-016` — **Назад** from step 3 returns to step 2 while preserving the current in-session prototype state.
- `BR-CAM-017` — Step 4 is **Рекламные материалы**. Its upload interface is defined in `rules/creatives.md`.
- `BR-CAM-018` — **Назад** from step 4 returns to step 3.
- `BR-CAM-019` — Step 4 is optional. Continuing or skipping ends the wizard and opens the campaign’s **Креативы** section; see `rules/creatives.md`.
- `BR-CAM-024` — The campaign list displays cards showing campaign name, its bound legal entity in small muted text, creation date, content-format name, budget, campaign status, placement count and a breakdown of placement statuses.
- `BR-CAM-025` — Clicking a campaign card or its **Перейти** action opens that campaign's **Управление рекламной кампанией** page.
- `BR-CAM-027` — A campaign card has a trash/delete icon that moves the campaign into the campaign trash in the current prototype session.
- `BR-CAM-028` — Campaign cards may be grouped under a named campaign group in the main campaign list; campaigns without a group remain standalone cards.
- `BR-CAM-029` — The current wireframe groups **Рекламная кампания 2** and **Рекламная кампания 3** under **VK Диваны**, while **Рекламная кампания 1** remains ungrouped.
- `BR-CAM-033` — The campaign list has a **Создать группу** action.
- `BR-CAM-034` — In the current prototype, **Создать группу** creates a named campaign group in the current browser session; an empty group remains visible and can later contain campaigns.
- `BR-CAM-035` — The campaign list has a **Корзина** action for campaigns that were removed from the main campaign list.
- `BR-CAM-036` — A campaign in the trash can be restored to the campaign list.
- `BR-CAM-037` — A campaign in the trash can also be deleted permanently; the current prototype performs these trash operations only in the current browser session.

## Campaign lifecycle

- `BR-CAM-030` — Advertising campaign statuses are **Черновик**, **В работе**, **Завершена**.
- `BR-CAM-031` — The advertising campaign status describes the lifecycle of the campaign container and is intentionally less detailed than placement statuses.
- `BR-CAM-032` — Different placements inside one campaign may be in different lifecycle stages at the same time while the campaign itself remains **В работе**.

## Campaign management

- `BR-CAM-020` — **Управление рекламной кампанией** displays the campaign name/subtitle and one continuous list of placements belonging directly to the campaign.
- `BR-CAM-021` — Each placement row shows placement name, channel, cost, status (when present) and placement actions.
- `BR-CAM-022` — Placements are visible immediately, without expandable intermediate containers or channel grouping.
- `BR-CAM-023` — Добавить размещения uses the same platform. Digital selections are reflected in the current session on completion. Outdoor uses static examples.
- `BR-CAM-026` — The management page has a **Креативы** action next to **Добавить размещения** that opens the campaign creative library defined in `rules/creatives.md`.

- `BR-CAM-038` — Campaign management shows available public placement counters inline and, for outdoor campaigns, a map with color-coded markers reflecting existing placement statuses. See `rules/statistics.md`.

Steps 1–4 are the complete campaign-creation wizard currently defined. Campaign management begins after the wizard.


Digital drafts enter their own campaign in this browser session. Author requests can be sent together or individually after supplying a brief and dates. No live submission.
