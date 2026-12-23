# Placement Rules

## Campaign creation — step 3: Размещения

- `BR-PLC-001` — Step 3 shows a placement catalog on the right and a planning basket on the left.
- `BR-PLC-002` — The left basket shows the assigned budget, selected-placement total and remaining budget (or an over-budget amount). It uses the campaign budget; the fixed demo budget is used only when no campaign budget was entered. The budget can be edited in the basket.
- `BR-PLC-003` — The catalog shows matching placement cards under **Подходящие размещения**.
- `BR-PLC-004` — Cards show offer, price, median views, forecast and period, forecast CPM, language, content region, frequency, subscribers, ER/ERR and available reach and demographic source. No demographic chart without data.
- `BR-PLC-005` — The placement price is displayed in rubles next to its basket action; the platform is shown on the card when applicable.
- `BR-PLC-006` — A placement already included in the basket has a green **В корзине** button.
- `BR-PLC-007` — Clicking **В корзине** removes the placement from the session basket and changes the button to **В корзину**.
- `BR-PLC-008` — Clicking **В корзину** adds the placement to the session basket. The basket list and totals update immediately.
- `BR-PLC-009` — The catalog uses the step-2 target filters, price range and selected platforms. The wireframe demonstrates matching on fixed fixture attributes.
- `BR-PLC-010` — Search by name, sort by relevance, subscribers, views, price or CPM.
- `BR-PLC-011` — The basket starts empty. Existing basket selections are preserved when navigating between steps in the same session.
- `BR-PLC-012` — Basket totals are the sum of selected fixture prices. Manual selection can exceed the budget; the basket then shows the excess. This is a planning demonstration, not billing.

## Basket and automatic selection

- `BR-PLC-029` — The left planning basket lists selected placements with names, applicable platforms, prices and a remove action.
- `BR-PLC-030` — **Автоподбор** includes suitable placements based on the configured targets and price, within the assigned budget.
- `BR-PLC-031` — Auto-fill preserves manual choices, respects platform, format, targeting, price, optional CPM cap and remaining budget. Demo sorts by forecast CPM then relevance. Rebuild removes only automatic choices. Swap requires confirmation, keeps the old item until then and respects remaining funds.
- `BR-PLC-032` — Automatic selection reports when no matching placement fits the remaining budget. It is unavailable when no positive budget remains.
- `BR-PLC-033` — If filters change, existing basket selections remain visible; selections outside the current filters are marked in the basket.

## Campaign management

- `BR-PLC-013` — Placements belong directly to the campaign and appear in one continuous list. There is no intermediate purchasing entity.
- `BR-PLC-014` — The list is visible immediately, without expandable grouping cards.
- `BR-PLC-015` — Each placement row includes its channel name; channels do not group or hide placements and do not have an independent lifecycle status.
- `BR-PLC-016` — A placement shows its name, cost and status when the placement lifecycle has started.
- `BR-PLC-018` — Each placement has a **Креатив** action. It opens a right-side drawer with the current creative, one upload area and a searchable selector of previously uploaded campaign creatives. Apply/cancel and replacement confirmation operate on that placement only; see `rules/creatives.md`.
- `BR-PLC-019` — Next to **Креатив**, a placement can show a positive moderation indicator; hovering or focusing it displays **Креатив промодерирован**.
- `BR-PLC-020` — Each placement has a pink-red **Отменить** action. In the current wireframe it opens a closable modal and does not execute cancellation.
- `BR-PLC-021` — A sent placement request enables **Связаться**, opening or creating the selected contact-pair chat with the placement reference in the composer. Applicable sending/receiving contacts can be chosen before entry. Draft placements cannot contact a counterparty.
- `BR-PLC-028` — The placement has a single **Связаться** action; there is no separate placement chat. Messages appear in the common conversation of the selected contacts.

## Placement lifecycle

- `BR-PLC-023` — Placement statuses are **Модерация**, **Согласование**, **Ждет публикации**, **Опубликовано**, **Отменено**.
- `BR-PLC-024` — Preliminary placements in the draft campaign fixture have no lifecycle status yet. No additional launch transition is implemented in the wireframe.
- `BR-PLC-025` — Mixed placement statuses inside one campaign are normal.
- `BR-PLC-026` — Campaign cards display a breakdown of placement statuses; placements without a lifecycle status appear as **Без статуса** in summaries and chat context.

Specific channel names, placement names, statuses, demographic distributions, relevance values, prices, budget numbers and date ranges shown in the prototype are mock fixture data unless separately defined as business rules.

In placement rows and publisher request details, the only contact label is **Наш контакт** for the current account’s own internal contact. No sender/recipient pair or counterpart internal contact is shown. The counterpart organization and ordinary message authorship remain distinct from private internal contact names.


For long video author offers display duration and production-inclusive price. The brief and review replace ready creative selection for this offer only. Approval, moderation and release are separate demo actions. No financial decisions on cancellation after production.
