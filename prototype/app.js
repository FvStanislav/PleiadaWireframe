const screens = {
  campaigns: {
    title: "Рекламные кампании",
    text: "Основной список рекламных кампаний."
  },
  reports: {
    title: "Отчеты",
    text: "Раздел для формирования кастомных отчетов."
  },
  chats: {
    title: "Чаты",
    text: "Диалоги с контрагентами и обсуждения размещений."
  },
  profile: {
    title: "Аккаунт организации",
    text: "Сотрудники, доступы и юридические лица внутри аккаунта контрагента."
  },
  billing: {
    title: "Платежи и документы",
    text: "Управление юридическими документами и расчетами."
  },
  help: {
    title: "Помощь",
    text: "Документация и возможность написать в поддержку."
  }
};

const screen = document.querySelector("#screen");
const navItems = document.querySelectorAll(".nav-item");

const campaignDraft = {
  cpm:"",
  name: "",
  contentType: "",
  placements: [],
  budget: "",
  media: {
    platforms: [], language:"",region:"",frequencyFrom:"",frequencyTo:"",
    priceFrom: "",
    priceTo: "",
    topics: [],
    subscribersFrom: "",
    subscribersTo: "",
    viewsFrom: "",
    viewsTo: "",
    reachFrom: "",
    reachTo: "",
    erFrom: "",
    erTo: "",
    errFrom: "",
    errTo: "",
    geography: [],
    gender: [],
    ageFrom: "",
    ageTo: ""
  }
};

document.querySelector("#account-name").textContent = mockData.client.nickname;
document.querySelector("#account-balance").textContent = mockData.client.balance;

function setActiveNav(name) {
  const activeSection = name.startsWith("campaign-create") ? "campaigns" : name;

  navItems.forEach((item) => {
    item.classList.toggle("active", item.dataset.screen === activeSection);
  });
}

function renderCampaigns() {
  screen.innerHTML = `
    <div class="page-header-row">
      <div class="page-header">
        <h1>Рекламные кампании</h1>
        <p>Основной список рекламных кампаний.</p>
      </div>
      <button class="primary-button" id="create-campaign">Создать</button>
    </div>

    <div class="panel placeholder">
      <strong>Список РК пока не спроектирован</strong>
      <p>На этом этапе зафиксирован переход к созданию новой рекламной кампании.</p>
    </div>
  `;

  document.querySelector("#create-campaign").addEventListener("click", () => render("campaign-create-step1"));
}

function contentOptions() {
  return Object.entries(mockData.campaignCreation.contentTypes)
    .map(([key, item]) => `<option value="${key}" ${campaignDraft.contentType === key ? "selected" : ""}>${item.label}</option>`)
    .join("");
}

function checkboxOptions(items, selected) {
  return items
    .map((item) => `
      <label class="checkbox-row">
        <input type="checkbox" value="${item}" ${selected.includes(item) ? "checked" : ""}>
        <span>${item}</span>
      </label>
    `)
    .join("");
}

function contentDependentOptions(items, selected, emptyText) {
  if (!campaignDraft.contentType) {
    return `<div class="multi-select-empty">${emptyText}</div>`;
  }

  return checkboxOptions(items, selected);
}

function multiSelectSummary(selected, emptyText, disabledText = null) {
  if (disabledText && !campaignDraft.contentType) return disabledText;
  if (!selected.length) return emptyText;
  if (selected.length === 1) return selected[0];
  return `Выбрано: ${selected.length}`;
}

function placementOptions() {
  const items = campaignDraft.contentType
    ? mockData.campaignCreation.contentTypes[campaignDraft.contentType].placements
    : [];

  return contentDependentOptions(items, campaignDraft.placements, "Сначала выберите формат контента");
}

function saveStep1Fields() {
  const name = document.querySelector("#campaign-name");
  const budget = document.querySelector("#campaign-budget");

  if (name) campaignDraft.name = name.value;
  campaignDraft.cpm = screen.querySelector("#target-cpm")?.value || "";
  if (budget) campaignDraft.budget = budget.value;
}

function syncRootMultiSelect(selector, targetArray, summarySelector, emptyText) {
  const selected = Array.from(
    document.querySelectorAll(`${selector} input[type='checkbox']:checked`)
  ).map((item) => item.value);

  if (targetArray === "placements") {
    campaignDraft[targetArray] = selected;
    document.querySelector(summarySelector).textContent = multiSelectSummary(selected, emptyText);
  } else {
    campaignDraft.media[targetArray] = selected;
    document.querySelector(summarySelector).textContent = multiSelectSummary(selected, emptyText);
  }
}

function renderCampaignCreateStep1() {
  campaignDraft.legalEntityId = currentLegalEntity("advertiser").id;

  screen.innerHTML = `
    <div class="wizard-header">
      <div>
        <button class="back-button" id="exit-campaign-create">← Рекламные кампании</button>
        <h1>Создание рекламной кампании</h1>
      </div>
      <div class="wizard-step">Шаг 1</div>
    </div>

    <div class="wizard-progress">
      <div class="wizard-progress-item active">
        <span>1</span>
        <strong>Параметры РК</strong>
      </div>
      <div class="wizard-progress-line"></div>
      <div class="wizard-progress-item future">
        <span>2</span>
        <strong>Подбор медиа</strong>
      </div>
    </div>

    <div class="panel form-panel">
      <div class="field">
        <p class="organization-hint">Юрлицо новой РК: ${organizationEscape(currentLegalEntity("advertiser").name)}</p>
        <label for="campaign-name">Название</label>
        <input id="campaign-name" type="text" value="${organizationEscape(campaignDraft.name)}" placeholder="Например, Осенняя кампания">
      </div>

      ${renderEndAdvertiserField()}
      <div class="field">
        <label for="campaign-content-type">Формат контента</label>
        <select id="campaign-content-type">
          <option value="">Выберите формат контента</option>
          ${contentOptions()}
        </select>
      </div>

      ${campaignDraft.contentType && campaignDraft.contentType !== "outdoor" ? `
      <div class="field"><label for="platform">Платформа</label>
        <select id="platform" required><option value="">Выберите платформу</option>
        ${mockData.campaignCreation.contentTypes[campaignDraft.contentType].platforms.map(p=>`<option ${campaignDraft.media.platforms.includes(p)?"selected":""}>${p}</option>`).join("")}</select></div>
      <div class="field"><label for="target-cpm">Целевой CPM до, ₽</label>
        <input id="target-cpm" type="number" min="1" value="${campaignDraft.cpm}" placeholder="Без ограничения"></div>` : ""}
      <div class="field">
        <label>Форматы размещения</label>
        <details class="multi-select" ${campaignDraft.contentType ? "" : "data-disabled"}>
          <summary id="placement-summary">${multiSelectSummary(campaignDraft.placements, "Выберите форматы размещения", "Сначала выберите формат контента")}</summary>
          <div class="multi-select-menu" id="placement-options">
            ${placementOptions()}
          </div>
        </details>
        <div class="field-hint">Можно выбрать несколько вариантов.</div>
      </div>

      <div class="field">
        <label for="campaign-budget">Бюджет</label>
        <div class="money-input">
          <input id="campaign-budget" type="text" inputmode="decimal" value="${organizationEscape(campaignDraft.budget)}" placeholder="0">
          <span>₽</span>
        </div>
      </div>

    </div>

    <div class="wizard-actions">
      <button class="secondary-button" id="campaign-back">Назад</button>
      <button class="primary-button" id="campaign-next">Далее</button>
    </div>
  `;

  document.querySelector("#exit-campaign-create").addEventListener("click", () => render("campaigns"));
  document.querySelector("#campaign-back").addEventListener("click", () => render("campaigns"));

  bindEndAdvertiserField();
  const platform=screen.querySelector("#platform");
  if(platform) platform.onchange=()=>{
    resetPlan();
    campaignDraft.media.platforms=platform.value?[platform.value]:[];
    campaignDraft.placements=[];
    saveStep1Fields();
    render("campaign-create-step1");
  };
  document.querySelector("#campaign-content-type").addEventListener("change", (event) => {
    saveStep1Fields();
    campaignDraft.contentType = event.target.value;
    resetPlan(); campaignDraft.cpm=""; campaignDraft.placements = [];
    campaignDraft.media.platforms = [];
    render("campaign-create-step1");
  });

  document.querySelectorAll("#placement-options input[type='checkbox']").forEach((checkbox) => {
    checkbox.addEventListener("change", () => {
      syncRootMultiSelect("#placement-options", "placements", "#placement-summary", "Выберите форматы размещения");
    });
  });

  document.querySelectorAll(".multi-select[data-disabled]").forEach((multiSelect) => {
    multiSelect.addEventListener("click", (event) => event.preventDefault());
  });

  document.querySelector("#campaign-next").addEventListener("click", () => {
    saveStep1Fields();
    if(!campaignDraft.contentType) return screen.querySelector("#campaign-content-type").focus();
    if(platform && !platform.reportValidity()) return;
    if(platform && !screen.querySelector("#target-cpm").reportValidity())return;
    if(platform && !campaignDraft.placements.length){
      screen.querySelector("#placement-summary").parentElement.open=true;
      screen.querySelector("#placement-summary").focus();return;
    }
    render("campaign-create-step2");
  });
}

function rangeField(label, key, min, max, step = 1, suffix = "") {
  const from = campaignDraft.media[`${key}From`];
  const to = campaignDraft.media[`${key}To`];

  return `
    <div class="field">
      <label>${label}</label>
      <div class="date-range">
        <div>
          <span class="sub-label">От${suffix}</span>
          <input id="${key}-from" type="number" min="${min}" max="${max}" step="${step}" value="${from}" placeholder="${min}">
        </div>
        <div>
          <span class="sub-label">До${suffix}</span>
          <input id="${key}-to" type="number" min="${min}" max="${max}" step="${step}" value="${to}" placeholder="${max}">
        </div>
      </div>
    </div>
  `;
}

function geographySummary() {
  const selected = campaignDraft.media.geography;
  if (!selected.length) return "Выберите географию";
  if (selected.length === 1) return selected[0].split("/")[1];
  return `Выбрано: ${selected.length}`;
}

function geographyOptions() {
  return Object.entries(mockData.campaignCreation.mediaSelection.geography)
    .map(([country, cities]) => {
      const selectedCount = cities.filter((city) => campaignDraft.media.geography.includes(`${country}/${city}`)).length;
      const checked = selectedCount === cities.length ? "checked" : "";

      return `
        <details class="geo-group">
          <summary>
            <label class="checkbox-row geo-country-row" onclick="event.stopPropagation()">
              <input type="checkbox" class="geo-country" data-country="${country}" ${checked}>
              <span>${country}</span>
            </label>
          </summary>
          <div class="geo-children">
            ${cities.map((city) => `
              <label class="checkbox-row">
                <input type="checkbox" class="geo-city" data-country="${country}" value="${country}/${city}" ${campaignDraft.media.geography.includes(`${country}/${city}`) ? "checked" : ""}>
                <span>${city}</span>
              </label>
            `).join("")}
          </div>
        </details>
      `;
    })
    .join("");
}

function syncGeographyState() {
  campaignDraft.media.geography = Array.from(document.querySelectorAll(".geo-city:checked"))
    .map((input) => input.value);

  document.querySelector("#geography-summary").textContent = geographySummary();

  document.querySelectorAll(".geo-country").forEach((countryInput) => {
    const country = countryInput.dataset.country;
    const children = Array.from(document.querySelectorAll(`.geo-city[data-country="${country}"]`));
    const checkedCount = children.filter((input) => input.checked).length;
    countryInput.checked = checkedCount === children.length;
    countryInput.indeterminate = checkedCount > 0 && checkedCount < children.length;
  });
}

function saveStep2Fields() {
  for(const key of ["language","region"]) campaignDraft.media[key]=screen.querySelector("#"+key)?.value||"";
  ["frequency","price", "subscribers", "views", "reach", "er", "err", "age"].forEach((key) => {
    const from = document.querySelector(`#${key}-from`);
    const to = document.querySelector(`#${key}-to`);
    if (from) campaignDraft.media[`${key}From`] = from.value;
    if (to) campaignDraft.media[`${key}To`] = to.value;
  });
}

function renderCampaignCreateStep2() {
  const mediaData = mockData.campaignCreation.mediaSelection;

  screen.innerHTML = `
    <div class="wizard-header">
      <div>
        <button class="back-button" id="exit-campaign-create">← Рекламные кампании</button>
        <h1>Создание рекламной кампании</h1>
      </div>
      <div class="wizard-step">Шаг 2</div>
    </div>

    <div class="wizard-progress">
      <div class="wizard-progress-item complete">
        <span>1</span>
        <strong>Параметры РК</strong>
      </div>
      <div class="wizard-progress-line complete"></div>
      <div class="wizard-progress-item active">
        <span>2</span>
        <strong>Подбор медиа</strong>
      </div>
      <div class="wizard-progress-line"></div>
      <div class="wizard-progress-item future">
        <span>3</span>
        <strong>Следующий шаг</strong>
      </div>
    </div>

    <div class="panel form-panel">
      ${campaignDraft.contentType==="outdoor"?"":`
      <div class="field"><label for="language">Язык контента</label><select id="language"><option value="">Любой</option>${["Русский","Английский"].map(x=>`<option ${campaignDraft.media.language===x?"selected":""}>${x}</option>`).join("")}</select></div>
      <div class="field"><label for="region">География контента</label><select id="region"><option value="">Любая</option>${["Москва","Пермь","Россия"].map(x=>`<option ${campaignDraft.media.region===x?"selected":""}>${x}</option>`).join("")}</select></div>
      ${rangeField("Публикаций в месяц","frequency",0,10000)}
      <p class="field-hint">Платформа · ${campaignDraft.media.platforms[0]}. При выборе пола, возраста или географии аудитории площадки без соответствующих данных исключаются.</p>`}
      ${rangeField("Стоимость размещения", "price", 0, 100000000, 1, ", ₽")}
      <div class="field">
        <label>Тематика</label>
        <details class="multi-select">
          <summary id="topics-summary">${multiSelectSummary(campaignDraft.media.topics, "Выберите тематики")}</summary>
          <div class="multi-select-menu" id="topics-options">
            ${checkboxOptions(mediaData.topics, campaignDraft.media.topics)}
          </div>
        </details>
        <div class="field-hint">Можно выбрать несколько вариантов.</div>
      </div>

      ${rangeField("Подписчиков", "subscribers", 0, 10000000)}
      ${rangeField("Медиана просмотров публикации", "views", 0, 100000000)}
      ${rangeField("Охват", "reach", 0, 10000000)}
      ${rangeField("ER", "er", 0, 100, 0.01, ", %")}
      ${rangeField("ERR", "err", 0, 100, 0.01, ", %")}

      <div class="field">
        <label>География аудитории</label>
        <details class="multi-select geography-select">
          <summary id="geography-summary">${geographySummary()}</summary>
          <div class="multi-select-menu geography-menu" id="geography-options">
            ${geographyOptions()}
          </div>
        </details>
        <div class="field-hint">Выбор страны выбирает или снимает все вложенные города.</div>
      </div>

      <div class="field">
        <label>Пол</label>
        <details class="multi-select">
          <summary id="gender-summary">${multiSelectSummary(campaignDraft.media.gender, "Выберите пол")}</summary>
          <div class="multi-select-menu" id="gender-options">
            ${checkboxOptions(mediaData.gender, campaignDraft.media.gender)}
          </div>
        </details>
        <div class="field-hint">Можно выбрать несколько вариантов.</div>
      </div>

      ${rangeField("Возраст", "age", 10, 120)}
    </div>

    <div class="wizard-actions">
      <button class="secondary-button" id="campaign-back-step1">Назад</button>
      <button class="primary-button" id="campaign-next-step3">Далее</button>
    </div>
  `;

  document.querySelector("#exit-campaign-create").addEventListener("click", () => render("campaigns"));

  document.querySelectorAll("#topics-options input[type='checkbox']").forEach((checkbox) => {
    checkbox.addEventListener("change", () => {
      syncRootMultiSelect("#topics-options", "topics", "#topics-summary", "Выберите тематики");
    });
  });

  document.querySelectorAll("#gender-options input[type='checkbox']").forEach((checkbox) => {
    checkbox.addEventListener("change", () => {
      syncRootMultiSelect("#gender-options", "gender", "#gender-summary", "Выберите пол");
    });
  });

  document.querySelectorAll(".geo-country").forEach((countryInput) => {
    const country = countryInput.dataset.country;
    const children = Array.from(document.querySelectorAll(`.geo-city[data-country="${country}"]`));
    const checkedCount = children.filter((input) => input.checked).length;
    countryInput.indeterminate = checkedCount > 0 && checkedCount < children.length;

    countryInput.addEventListener("change", () => {
      children.forEach((child) => {
        child.checked = countryInput.checked;
      });
      syncGeographyState();
    });
  });

  document.querySelectorAll(".geo-city").forEach((cityInput) => {
    cityInput.addEventListener("change", syncGeographyState);
  });

  document.querySelector("#campaign-back-step1").addEventListener("click", () => {
    saveStep2Fields();
    render("campaign-create-step1");
  });

  document.querySelector("#campaign-next-step3").addEventListener("click", () => {
    saveStep2Fields();
    render("campaign-create-step3");
  });
}

function renderCampaignCreateStep3() {
  screen.innerHTML = `
    <div class="wizard-header">
      <div>
        <button class="back-button" id="exit-campaign-create">← Рекламные кампании</button>
        <h1>Создание рекламной кампании</h1>
      </div>
      <div class="wizard-step">Следующий шаг</div>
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
    </div>

    <div class="panel placeholder">
      <strong>Следующий шаг пока не определен</strong>
      <p>Параметры первых двух шагов сохранены в состоянии прототипа. Содержимое следующего шага будет добавлено после уточнения.</p>
    </div>

    <div class="wizard-actions">
      <button class="secondary-button" id="campaign-back-step2">Назад</button>
    </div>
  `;

  document.querySelector("#exit-campaign-create").addEventListener("click", () => render("campaigns"));
  document.querySelector("#campaign-back-step2").addEventListener("click", () => render("campaign-create-step2"));
}

function renderPlaceholder(current) {
  screen.innerHTML = `
    <div class="page-header">
      <h1>${current.title}</h1>
      <p>${current.text}</p>
    </div>

    <div class="panel placeholder">
      <strong>Страница пока не спроектирована</strong>
      <p>На этом этапе зафиксированы только структура верхнего меню и назначение раздела.</p>
    </div>
  `;
}

function render(name) {
  if (name === "statistics") name = "campaigns";
  if (name === "campaigns") {
    renderCampaigns();
  } else if (name === "media-library") {
    renderOrganizationMediaLibrary();
  } else if (name === "profile") {
    renderOrganizations("advertiser");
  } else if (name === "chats") {
    renderChatsWorkspace("advertiser");
  } else if (name === "campaign-create-step1") {
    renderCampaignCreateStep1();
  } else if (name === "campaign-create-step2") {
    renderCampaignCreateStep2();
  } else if (name === "campaign-create-step3") {
    renderCampaignCreateStep3();
  } else {
    renderPlaceholder(screens[name] || screens.campaigns);
  }

  setActiveNav(name);
}

navItems.forEach((item) => {
  item.addEventListener("click", () => render(item.dataset.screen));
});

render("campaigns");
