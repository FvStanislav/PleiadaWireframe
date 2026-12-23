# Media Rules

## Campaign creation — step 2: Подбор медиа

- `BR-MED-001` — Тематика is a multi-select of the sample categories in mock-data.js.
- `BR-MED-002` — **Подписчиков** is a numeric range from **0** to **10,000,000**.
- `BR-MED-003` — Filter by median views of comparable publications.
- `BR-MED-004` — **Охват** is a numeric range from **0** to **10,000,000**.
- `BR-MED-005` — **ER** is a percentage range from **0%** to **100%** with a **0.01 percentage point** step.
- `BR-MED-006` — **ERR** is a percentage range from **0%** to **100%** with a **0.01 percentage point** step.
- `BR-MED-007` — **География** is a hierarchical multi-select.
- `BR-MED-008` — Current geography hierarchy: **Россия → Москва, Пермь**; **Китай → Пекин, Шанхай**.
- `BR-MED-009` — Selecting or clearing a parent geography item automatically selects or clears all its child items.
- `BR-MED-010` — If only some child geography items are selected, the parent is shown in a partial/indeterminate state.
- `BR-MED-011` — **Пол** is a multi-select field with: **Мужской**, **Женский**.
- `BR-MED-012` — **Возраст** is a numeric range from **10** to **120**.

- `BR-MED-013` — **Стоимость размещения** is a ruble price range (**От / До**) used when selecting placements.
- `BR-MED-014` — Platform is inherited from step 1. Language, content region and monthly publication frequency supplement audience geography. Unknown audience data is excluded only for requested missing attributes.
- `BR-MED-015` — **Наружная реклама** has no platform-selection field.
- `BR-MED-016` — Changing the content format clears selected platforms; returning between steps preserves filters in the current browser session.

These are selection filters for campaign media matching. The wireframe applies simple checks to fixed fixture attributes to demonstrate selection. Audience gender/age checks only illustrate audience presence; real audience scoring, validation and ranking are not specified.
