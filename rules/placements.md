# Placement Rules

## Campaign creation — step 3: Размещения

- `BR-PLC-001` — Step 3 shows the **Размещения** list of media placements selected for the campaign.
- `BR-PLC-002` — The step displays **Запланированный бюджет** and **Предварительный бюджет** as separate informational values.
- `BR-PLC-003` — Recommended placements are displayed as a list of media cards under **Подобрали для вас размещения**.
- `BR-PLC-004` — A media card shows: media name, subscribers, views, reach, ER, ERR, audience gender ratio, audience age distribution, publications per month and placement price.
- `BR-PLC-005` — The placement price is displayed in rubles immediately to the left of the campaign inclusion button.
- `BR-PLC-006` — A placement already included in the campaign has a green **Добавлено в РК** button.
- `BR-PLC-007` — Clicking **Добавлено в РК** removes the placement from the current prototype campaign selection and changes the button to black **Добавить в РК**.
- `BR-PLC-008` — Clicking **Добавить в РК** adds the placement back and restores green **Добавлено в РК** state.
- `BR-PLC-009` — **Могут подойти** shows other media that conceptually match the step-2 filters; the prototype does not calculate that matching and uses fixed mock cards.
- `BR-PLC-010` — **Могут подойти** supports name search and ordering by relevance, subscribers, views or price.
- `BR-PLC-011` — Suggested media cards start outside the campaign with black **Добавить в РК** state.
- `BR-PLC-012` — No budget recalculation rule is defined yet for adding or removing placements; the prototype budget values remain informational until that behavior is specified.

## Campaign management

- `BR-PLC-013` — Placements belong directly to the campaign and appear in one continuous list. There is no intermediate purchasing entity.
- `BR-PLC-014` — The list is visible immediately, without expandable grouping cards.
- `BR-PLC-015` — Each placement row includes its channel name; channels do not group or hide placements and do not have an independent lifecycle status.
- `BR-PLC-016` — A placement shows its name, cost and status when the placement lifecycle has started.
- `BR-PLC-018` — Each placement has a **Креатив** action. In the current wireframe it opens an empty modal that can be closed; creative content inside this modal is not yet defined.
- `BR-PLC-019` — Next to **Креатив**, a placement can show a positive moderation indicator; hovering or focusing it displays **Креатив промодерирован**.
- `BR-PLC-020` — Each placement has a pink-red **Отменить** action. In the current wireframe it opens a closable modal and does not execute cancellation.
- `BR-PLC-021` — Each placement row has a **Связаться** action for its channel, opening the compact general conversation with the responsible organization.
- `BR-PLC-028` — Each placement has a **Чат** action that opens its own compact discussion, linked to the same counterpart and conversation as the full **Чаты** section.

## Placement lifecycle

- `BR-PLC-023` — Placement statuses are **Модерация**, **Согласование**, **Ждет публикации**, **Опубликовано**, **Отменено**.
- `BR-PLC-024` — Preliminary placements in the draft campaign fixture have no lifecycle status yet. No additional launch transition is implemented in the wireframe.
- `BR-PLC-025` — Mixed placement statuses inside one campaign are normal.
- `BR-PLC-026` — Campaign cards display a breakdown of placement statuses; placements without a lifecycle status appear as **Без статуса** in summaries and chat context.

Specific channel names, placement names, statuses, demographic distributions, relevance values, prices, budget numbers and date ranges shown in the prototype are mock fixture data unless separately defined as business rules.
