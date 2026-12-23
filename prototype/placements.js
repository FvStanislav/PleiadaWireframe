let addingPlacements = false;

const placementSelectionState = {};
let autoPickMessage = "";

let suggestedSearch = "";
let suggestedSort = "relevance";

const baseRenderCampaignCreateStep2 = renderCampaignCreateStep2;

renderCampaignCreateStep2 = function () {
  baseRenderCampaignCreateStep2();
  const progressItems = screen.querySelectorAll(".wizard-progress-item");
  if (progressItems[2]) {
    progressItems[2].querySelector("strong").textContent = "Размещения";
  }
  adaptPlacementAddition();
};

function adaptPlacementAddition() {
  if (!addingPlacements) return;
  screen.querySelector(".wizard-header h1").textContent = "Добавление размещений";
  const exit = screen.querySelector("#exit-campaign-create");
  exit.textContent = "← К рекламной кампании";
  exit.addEventListener("click", (event) => {
    event.stopImmediatePropagation();
    renderCampaignManagement();
  }, { capture: true });
  const firstStep = screen.querySelector(".wizard-progress-item");
  const line = firstStep.nextElementSibling;
  firstStep.remove();
  if (line) line.remove();

  const back = screen.querySelector("#campaign-back-step1");
  if (back) back.addEventListener("click", (event) => {
    event.stopImmediatePropagation();
    saveStep2Fields();
    renderCampaignManagement();
  }, { capture: true });
}

function formatNumber(value) {
  return new Intl.NumberFormat("ru-RU").format(value);
}

function renderGenderAudience(gender) {
  return `
    <div class="audience-block">
      <div class="audience-title">Аудитория по полу</div>
      <div class="gender-labels">
        <span>Мужчины ${gender.male}%</span>
        <span>Женщины ${gender.female}%</span>
      </div>
      <div class="gender-scale" aria-label="Мужчины ${gender.male}%, женщины ${gender.female}%">
        <div class="gender-segment gender-male" style="width: ${gender.male}%"></div>
        <div class="gender-segment gender-female" style="width: ${gender.female}%"></div>
      </div>
    </div>
  `;
}

function renderAgeAudience(age) {
  const maxCount = Math.max(...age.map((item) => item.count), 1);

  return `
    <div class="audience-block">
      <div class="audience-title">Возраст аудитории</div>
      <div class="age-chart">
        ${age.map((item) => {
          const height = Math.max(8, Math.round((item.count / maxCount) * 72));
          return `
            <div class="age-column">
              <div class="age-count">${formatNumber(item.count)}</div>
              <div class="age-bar-wrap">
                <div class="age-bar" style="height: ${height}px"></div>
              </div>
              <div class="age-label">${item.label}</div>
            </div>
          `;
        }).join("")}
      </div>
    </div>
  `;
}

function renderSelectionPlacementCard(placement) {
  const isAdded = placementSelectionState[placement.id];

  return `
    <article class="media-card">
      <div class="media-card-header">
        <div>
          <div class="media-card-kicker">${placement.type}${selectionPlatform(placement) ? ` · ${selectionPlatform(placement)}` : ""}</div>
          <h3>${placement.name}</h3>${offerLine(placement)}
        </div>
        <div class="media-card-actions">
          <div class="media-price">
            <span>Цена:</span>
            <strong>${formatNumber(placement.price)} ₽</strong>
          </div>
          <button
            class="selection-toggle ${isAdded ? "is-added" : ""}"
            data-placement-id="${placement.id}"
            aria-pressed="${Boolean(isAdded)}"
          >${isAdded ? "В плане" : "В план"}</button>
        </div>
      </div>

      <div class="media-metrics">
        <div class="media-metric"><span>Подписчиков</span><strong>${formatNumber(placement.subscribers)}</strong></div>
        <div class="media-metric"><span>Медиана просмотров</span><strong>${formatNumber(placement.views)}</strong></div>
        <div class="media-metric"><span>Охват</span><strong>${placement.reach==null?"—":formatNumber(placement.reach)}</strong></div>
        <div class="media-metric"><span>ER</span><strong>${placement.er}%</strong></div>
        <div class="media-metric"><span>ERR</span><strong>${placement.err}%</strong></div>
        <div class="media-metric"><span>Публикаций в месяц</span><strong>${placement.publicationsPerMonth}</strong></div>
      </div>

      ${placement.gender?`<small>Аудитория · данные автора</small><div class="audience-grid">
        ${renderGenderAudience(placement.gender)}
        ${renderAgeAudience(placement.age)}
      </div>`:'<small>Данных об аудитории нет</small>'}
    </article>
  `;
}

function selectionInventory() {
  const selection = mockData.campaignCreation.placementSelection;
  return planOffers([...selection.placements, ...selection.suggestedPlacements]);
}

function selectionPlatform(placement) {
  return placement.platforms[campaignDraft.contentType] || "";
}

function matchesSelectionFilters(placement) {
  const filters = campaignDraft.media;
  const within = (value, from, to) => (from === "" || value >= Number(from)) && (to === "" || value <= Number(to));
  if (campaignDraft.contentType!=="outdoor") {
    if(campaignDraft.cpm && costPerThousand(placement)>Number(campaignDraft.cpm)) return false;
    if(filters.language && filters.language!==placement.language) return false;
    if(filters.region && filters.region!==placement.region) return false;
    if(!within(placement.publicationsPerMonth,filters.frequencyFrom,filters.frequencyTo)) return false;
    if(!placement.gender && (filters.geography.length || filters.gender.length || filters.ageFrom!=="" || filters.ageTo!=="")) return false;
    if(placement.reach==null && (filters.reachFrom!=="" || filters.reachTo!=="")) return false;
  }
  if (!within(placement.price, filters.priceFrom, filters.priceTo)) return false;
  if (campaignDraft.contentType !== "outdoor" && filters.platforms.length && !filters.platforms.includes(selectionPlatform(placement))) return false;
  for (const key of ["subscribers", "views", "reach", "er", "err"]) {
    if (!within(placement[key], filters[`${key}From`], filters[`${key}To`])) return false;
  }
  if (filters.topics.length && !filters.topics.some((topic) => placement.topics.includes(topic))) return false;
  if (filters.geography.length && !filters.geography.some((geo) => placement.geography.includes(geo))) return false;
  // Demo fixtures show whether the requested audience exists; no audience scoring is modeled.
  if (filters.gender.length && !filters.gender.some((gender) => placement.gender[gender === "Мужской" ? "male" : "female"] > 0)) return false;
  if (filters.ageFrom !== "" || filters.ageTo !== "") {
    const from = filters.ageFrom === "" ? 0 : Number(filters.ageFrom);
    const to = filters.ageTo === "" ? 120 : Number(filters.ageTo);
    if (!placement.age.some((group) => {
      const bounds = group.label.match(/\d+/g).map(Number);
      return group.count > 0 && bounds[0] <= to && (bounds[1] || 120) >= from;
    })) return false;
  }
  return true;
}

function selectionBudget() {
  const fallback = addingPlacements ? getCampaignManagement().budget : mockData.campaignCreation.placementSelection.plannedBudget;
  return campaignDraft.budget === "" ? fallback : Math.max(0, Number(String(campaignDraft.budget).replace(/\s/g, "").replace(",", ".")) || 0);
}

function cartPlacements() {
  return selectionInventory().filter((placement) => placementSelectionState[placement.id]);
}

function renderSelectionCart() {
  const root = document.querySelector("#selection-cart");
  if (!root) return;
  const items = cartPlacements();
  const total = items.reduce((sum, placement) => sum + placement.price, 0);
  const remaining = selectionBudget() - total;
  root.innerHTML = `
    <div class="cart-heading"><h2>Медиаплан</h2><span>${items.length}</span></div>
    <label class="cart-budget-label" for="selection-budget">Заданный бюджет, ₽</label>
    <input id="selection-budget" type="number" min="0" step="1" value="${selectionBudget()}">
    <div class="cart-totals"><div><span>Выбрано на</span><strong>${formatNumber(total)} ₽</strong></div>
      <div class="${remaining < 0 ? "cart-over-budget" : ""}"><span>${remaining < 0 ? "Превышение" : "Остаток"}</span><strong>${formatNumber(Math.abs(remaining))} ₽</strong></div></div>
    ${planTotals(items,total)}
    <button class="primary-button" id="auto-pick-placements" type="button" ${remaining <= 0 ? "disabled" : ""}>Автоподбор</button>
    <p class="cart-hint">Ручной выбор сохраняется при пересборке.</p>
    <div class="cart-feedback" role="status">${autoPickMessage}</div>
    <div class="cart-items">${items.length ? items.map((placement) => `
      <div class="cart-item"><div><strong>${placement.name}</strong><small>${placement.offer||selectionPlatform(placement)}</small><span>${formatNumber(placement.price)} ₽</span>
        ${matchesSelectionFilters(placement) ? "" : '<small class="cart-over-budget">Вне текущих фильтров</small>'}</div>
        <button type="button" class="swap" data-swap="${placement.id}" title="Заменить размещение">⇄</button>
        <button type="button" data-cart-remove="${placement.id}" aria-label="Убрать ${placement.name} из плана">×</button></div>`).join("") : '<p class="cart-empty">Добавьте размещения из списка или воспользуйтесь автоподбором.</p>'}</div>`;
  bindPlanning(root);
  root.querySelector("#selection-budget").addEventListener("change", (event) => {
    campaignDraft.budget = event.target.value || "0";
    autoPickMessage = "";
    renderSelectionCart();
  });
  root.querySelector("#auto-pick-placements").addEventListener("click", () => {
    let remainingBudget = selectionBudget() - cartPlacements().reduce((sum, placement) => sum + placement.price, 0);
    let added = 0;
    selectionInventory().filter(matchesSelectionFilters).sort(comparePlan).forEach((placement) => {
      if (!placementSelectionState[placement.id] && placement.price <= remainingBudget) {
        placementSelectionState[placement.id] = "auto";
        remainingBudget -= placement.price;
        added++;
      }
    });
    autoPickMessage = added ? `Добавлено размещений: ${added}` : "Подходящих размещений в пределах остатка бюджета нет.";
    refreshPlacementSelection();
  });
  root.querySelectorAll("[data-cart-remove]").forEach((button) => button.addEventListener("click", () => {
    placementSelectionState[button.dataset.cartRemove] = false;
    autoPickMessage = "";
    refreshPlacementSelection();
  }));
}

function refreshPlacementSelection() {
  renderSuggestedPlacements();
  renderSelectionCart();
}

function bindPlacementToggleButtons(root = document) {
  root.querySelectorAll(".selection-toggle").forEach((button) => {
    button.addEventListener("click", () => {
      const id = button.dataset.placementId;
      placementSelectionState[id] = !placementSelectionState[id];
      autoPickMessage = "";
      refreshPlacementSelection();
    });
  });
}

function getSuggestedPlacements() {
  const query = suggestedSearch.trim().toLowerCase();
  return selectionInventory().filter(matchesSelectionFilters).filter((placement) => placement.name.toLowerCase().includes(query)).sort((a, b) => {
    if(suggestedSort==="cpm") return comparePlan(a,b);
    if (suggestedSort === "subscribers") return b.subscribers - a.subscribers;
    if (suggestedSort === "views") return b.views - a.views;
    if (suggestedSort === "price") return a.price - b.price;
    return b.relevance - a.relevance;
  });
}

function renderSuggestedPlacements() {
  const list = document.querySelector("#suggested-media-list");
  if (!list) return;

  const items = getSuggestedPlacements();
  list.innerHTML = items.length
    ? items.map(renderSelectionPlacementCard).join("")
    : `<div class="suggested-empty">По вашему запросу ничего не найдено.</div>`;

  bindPlacementToggleButtons(list);
}

renderCampaignCreateStep3 = function () {
  accountPage = () => renderCampaignCreateStep3();
  screen.innerHTML = `
    <div class="wizard-header">
      <div>
        <button class="back-button" id="exit-campaign-create">← Рекламные кампании</button>
        <h1>Создание рекламной кампании</h1>
      </div>
      <div class="wizard-step">Шаг 3</div>
    </div>

    <div class="wizard-progress">
      <div class="wizard-progress-item complete">
        <span>1</span>
        <strong>Параметры РК</strong>
      </div>
      <div class="wizard-progress-line complete"></div>
      <div class="wizard-progress-item complete">
        <span>2</span>
        <strong>Подбор медиа</strong>
      </div>
      <div class="wizard-progress-line complete"></div>
      <div class="wizard-progress-item active">
        <span>3</span>
        <strong>Размещения</strong>
      </div>
      <div class="wizard-progress-line"></div>
      <div class="wizard-progress-item future">
        <span>4</span>
        <strong>Рекламные материалы</strong>
      </div>
    </div>

    <div class="placement-planner">
      <aside class="selection-cart" id="selection-cart" aria-label="Планирование размещений"></aside>
      <div class="selection-catalog">
    <section class="selection-section suggested-section">
      <div class="selection-section-header suggested-header">
        <h2>Подходящие размещения</h2>
        <div class="suggested-controls">
          <input
            id="suggested-search"
            class="suggested-search"
            type="search"
            value="${organizationEscape(suggestedSearch)}"
            placeholder="Поиск по названию"
            aria-label="Поиск по названию"
          >
          <select id="suggested-sort" class="suggested-sort" aria-label="Сортировка каналов">
            <option value="relevance" ${suggestedSort === "relevance" ? "selected" : ""}>По релевантности</option>
            <option value="subscribers" ${suggestedSort === "subscribers" ? "selected" : ""}>По подписчикам</option>
            ${campaignDraft.contentType==="outdoor"?"":`<option value="cpm" ${suggestedSort==="cpm"?"selected":""}>По CPM</option>`}
          <option value="views" ${suggestedSort === "views" ? "selected" : ""}>По просмотрам</option>
            <option value="price" ${suggestedSort === "price" ? "selected" : ""}>По цене</option>
          </select>
        </div>
      </div>
      <div class="media-card-list" id="suggested-media-list"></div>
    </section>
      </div>
    </div>

    <div class="wizard-actions">
      <button class="secondary-button" id="campaign-back-step2">Назад</button>
      <button class="primary-button" id="campaign-next-step4">Далее</button>
    </div>
  `;

  document.querySelector("#exit-campaign-create").addEventListener("click", () => render("campaigns"));
  document.querySelector("#campaign-back-step2").addEventListener("click", () => render("campaign-create-step2"));
  document.querySelector("#campaign-next-step4").addEventListener("click", renderCampaignCreateStep4);

  adaptPlacementAddition();
  refreshPlacementSelection();

  document.querySelector("#suggested-search").addEventListener("input", (event) => {
    suggestedSearch = event.target.value;
    renderSuggestedPlacements();
  });

  document.querySelector("#suggested-sort").addEventListener("change", (event) => {
    suggestedSort = event.target.value;
    renderSuggestedPlacements();
  });
};

function renderCampaignCreateStep4() {
  accountPage = () => renderCampaignCreateStep4();
  const uploadCampaignId = campaignDraft.contentType==="outdoor"&&!addingPlacements?"campaign-4":planKey();
  const uploadContentType = addingPlacements ? getCampaignManagement(uploadCampaignId).contentType : campaignDraft.contentType || getCampaignManagement(uploadCampaignId).contentType;
  creativeUploadContexts[uploadCampaignId] = {contentType:uploadContentType,formats:[...campaignDraft.placements]};
  screen.innerHTML = `
    <div class="wizard-header">
      <div>
        <button class="back-button" id="exit-campaign-create">← Рекламные кампании</button>
        <h1>Создание рекламной кампании</h1>
      </div>
      <div class="wizard-step">Шаг 4</div>
    </div>

    <div class="wizard-progress">
      <div class="wizard-progress-item complete"><span>1</span><strong>Параметры РК</strong></div>
      <div class="wizard-progress-line complete"></div>
      <div class="wizard-progress-item complete"><span>2</span><strong>Подбор медиа</strong></div>
      <div class="wizard-progress-line complete"></div>
      <div class="wizard-progress-item complete"><span>3</span><strong>Размещения</strong></div>
      <div class="wizard-progress-line complete"></div>
      <div class="wizard-progress-item active"><span>4</span><strong>Рекламные материалы</strong></div>
    </div>

    <section class="panel creative-upload-panel">
      <div class="creative-upload-header">
        <h2>Рекламные материалы · необязательно</h2>
        <p>Необязательный шаг. Добавьте материалы сейчас или загрузите их позже в разделе «Креативы».</p>
      </div>
      ${cartPlacements().some(p=>p.authored)?briefPanel(uploadCampaignId):""}
      ${cartPlacements().length&&cartPlacements().every(p=>p.authored)?"":renderCreativeUploadBlocks(uploadCampaignId,true)}
    </section>

    <div class="wizard-actions">
      <button class="secondary-button" id="campaign-back-step3">Назад</button>
      <div class="creative-step-actions">
        <button class="secondary-button" id="skip-creative-upload">Пропустить → Креативы</button>
        <button class="primary-button" id="campaign-next-step5">Перейти к креативам</button>
      </div>
    </div>
  `;

  document.querySelector("#exit-campaign-create").addEventListener("click", () => render("campaigns"));
  document.querySelector("#campaign-back-step3").addEventListener("click", () => render("campaign-create-step3"));
  adaptPlacementAddition();
  const campaignId = uploadCampaignId;
  if(screen.querySelector("[data-creative-drop]"))bindCreativeUploadBlocks(campaignId);
  const openCreatives = () => { if(uploadContentType==="outdoor"){activeCampaignId=campaignId;renderCampaignCreatives();}else finishPlan(campaignId); };
  document.querySelector("#campaign-next-step5").addEventListener("click", openCreatives);
  document.querySelector("#skip-creative-upload").addEventListener("click", openCreatives);
}

function renderCampaignCreateStep5() {
  screen.innerHTML = `
    <div class="wizard-header">
      <div>
        <button class="back-button" id="exit-campaign-create">← Рекламные кампании</button>
        <h1>Создание рекламной кампании</h1>
      </div>
      <div class="wizard-step">Следующий шаг</div>
    </div>

    <div class="wizard-progress">
      <div class="wizard-progress-item complete"><span>1</span><strong>Параметры РК</strong></div>
      <div class="wizard-progress-line complete"></div>
      <div class="wizard-progress-item complete"><span>2</span><strong>Подбор медиа</strong></div>
      <div class="wizard-progress-line complete"></div>
      <div class="wizard-progress-item complete"><span>3</span><strong>Размещения</strong></div>
      <div class="wizard-progress-line complete"></div>
      <div class="wizard-progress-item complete"><span>4</span><strong>Рекламные материалы</strong></div>
    </div>

    <div class="panel placeholder">
      <strong>Следующий шаг пока не определен</strong>
      <p>Содержимое следующего шага будет добавлено после уточнения.</p>
    </div>

    <div class="wizard-actions">
      <button class="secondary-button" id="campaign-back-step4">Назад</button>
    </div>
  `;

  document.querySelector("#exit-campaign-create").addEventListener("click", () => render("campaigns"));
  document.querySelector("#campaign-back-step4").addEventListener("click", renderCampaignCreateStep4);
}

