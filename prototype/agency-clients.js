// Agency workflow fixtures. Data cards only; no third-party document uploads or real reporting.
const campaignAgencySchemes = {"campaign-1":"scheme-1", "campaign-2":"scheme-2"};
const agencyCampaignResults = {"campaign-1":{spent:14800,views:23413}, "campaign-2":{spent:0,views:0}};
const agencyAccount = currentAccount("advertiser");
agencyAccount.endAdvertisers.forEach((item) => { item.kind = "Юрлицо"; item.country = "Россия"; });
agencyAccount.agencyClients = [
  {id:"agency-client-1",name:"Мебельный бренд «Север»",inn:"Тестовый ИНН 1",note:"Прямой клиент",advertiserIds:["client-1"]},
  {id:"agency-client-2",name:"Агентство «Медиа Партнер»",inn:"Тестовый ИНН 3",note:"Заказывает рекламу для сети «Дом»",advertiserIds:["client-2"]}
];
agencyAccount.agencySchemes = [
  {id:"scheme-1",clientId:"agency-client-1",advertiserId:"client-1",legalEntityId:"legal-ad-1",title:"Север · прямой договор",ownExecutor:true,initialNumber:"С-15",initialDate:"2026-11-01",initialType:"Услуги",initialSubject:"Распространение рекламы",initialAmount:"",initialVat:"Без НДС",reporter:"pleiada"},
  {id:"scheme-2",clientId:"agency-client-2",advertiserId:"client-2",legalEntityId:"legal-ad-2",title:"Дом · через Медиа Партнер",ownExecutor:false,executorName:"Агентство «Медиа Партнер»",executorInn:"Тестовый ИНН 3",initialNumber:"Д-08",initialDate:"2026-11-01",initialType:"Посредничество",initialSubject:"Организация распространения рекламы",initialAmount:"",initialVat:"Без НДС",clientNumber:"МП-12",clientDate:"2026-11-03",clientType:"Услуги",clientSubject:"Распространение рекламы",clientAmount:"",clientVat:"Без НДС",reporter:"agency"}
];
agencyAccount.agencyReports = [
  {id:"agency-report-1",schemeId:"scheme-1",period:"Ноябрь 2026",status:"Передано",number:"А-11",date:"2026-11-30",start:"2026-11-01",end:"2026-11-30",amount:"14800",allocated:"14800",vat:"Без НДС"},
  {id:"agency-report-draft",schemeId:"scheme-1",period:"Декабрь 2026",status:"Нужны данные"},
  {id:"agency-report-2",schemeId:"scheme-2",period:"Ноябрь 2026",status:"Нужны данные"}
];

function agencyClientById(id) { return currentAccount("advertiser").agencyClients.find((item) => item.id === id); }
function agencySchemeById(id) { return currentAccount("advertiser").agencySchemes.find((item) => item.id === id); }
function agencyAdvertiser(id) { return currentAccount("advertiser").endAdvertisers.find((item) => item.id === id); }
function agencyClientSchemes(id) { return currentAccount("advertiser").agencySchemes.filter((item) => item.clientId === id); }
function agencyCampaigns(id) { return mockData.campaigns.filter((campaign) => agencySchemeById(campaignAgencySchemes[campaign.id])?.clientId === id); }
function agencySchemeReady(scheme) {
  const ad = agencyAdvertiser(scheme.advertiserId);
  const entity = currentAccount("advertiser").legalEntities.find((item) => item.id === scheme.legalEntityId);
  return Boolean(entity && entity.contract !== "Не указан" && ad?.name && ad.inn && scheme.initialDate && scheme.initialType &&
    (scheme.ownExecutor || (scheme.executorName && scheme.executorInn && scheme.clientDate && scheme.clientType)));
}
function agencyStatus(text, ready = false) { return `<span class="agency-status ${ready ? "is-ready" : ""}">${organizationEscape(text)}</span>`; }
function agencyDate(value) { return value ? value.split("-").reverse().join(".") : "Не указана"; }
function agencyMetrics(clientId) {
  const campaigns = agencyCampaigns(clientId);
  return {campaigns:campaigns.length,spent:campaigns.reduce((sum,c) => sum + (agencyCampaignResults[c.id]?.spent || 0),0),views:campaigns.reduce((sum,c) => sum + (agencyCampaignResults[c.id]?.views || 0),0)};
}
function agencyEmpty(text) { return `<p class="agency-empty">${text}</p>`; }
function agencyOptions(items,selected,empty) { return `${empty ? `<option value="">${empty}</option>` : ""}${items.map((item) => `<option value="${item.id}" ${item.id === selected ? "selected" : ""}>${organizationEscape(item.name || item.title)}</option>`).join("")}`; }

function renderAgencyClientsSummary(account) {
  if (account.workspace !== "advertiser") return "";
  return `<section class="panel organization-panel"><div class="organization-heading"><div><h2>Клиенты агентства</h2><p>Клиенты, конечные рекламодатели, кампании и отчетность в вашем кабинете.</p><small>Клиентов: ${account.agencyClients.length} · Рекламодателей: ${account.endAdvertisers.length}</small></div><button class="primary-button" id="open-agency-clients">Перейти к клиентам</button></div></section>`;
}
function renderAgencyClients() {
  const account = currentAccount("advertiser"); accountPage = renderAgencyClients;
  screen.innerHTML = `<div class="organization-page"><button class="back-button" id="clients-back">← Аккаунт организации</button><div class="page-header-row"><div class="page-header"><h1>Клиенты агентства</h1><p>Клиент может быть рекламодателем или посредником, который передает вам заказ.</p></div><button class="primary-button" id="add-agency-client">Добавить клиента</button></div>
    <section class="panel organization-panel">${account.agencyClients.map((client) => {
      const metrics = agencyMetrics(client.id), schemes = agencyClientSchemes(client.id);
      return `<article class="organization-member"><div><strong>${organizationEscape(client.name)}</strong><small>ИНН: ${organizationEscape(client.inn || "Не указан")}</small><p>${organizationEscape(client.note)}</p><small>Рекламодатели: ${client.advertiserIds.map((id) => organizationEscape(agencyAdvertiser(id)?.name || "")).join(", ") || "Не добавлены"}</small><small>РК: ${metrics.campaigns} · Расходы: ${formatNumber(metrics.spent)} ₽ · Просмотры: ${formatNumber(metrics.views)}</small>${agencyStatus(schemes.length && schemes.every(agencySchemeReady) ? "Данные для размещений заполнены" : "Нужно дополнить данные", schemes.length && schemes.every(agencySchemeReady))}</div><button class="secondary-button" data-open-agency-client="${client.id}">Открыть клиента</button></article>`;
    }).join("") || agencyEmpty("Клиентов пока нет.")}</section><p class="organization-hint">Клиентские карточки не создают отдельные входы и балансы. Расчеты с Pleiada ведутся по вашим юрлицам.</p></div>`;
  screen.querySelector('#clients-back').onclick = () => renderOrganizations("advertiser");
  screen.querySelector('#add-agency-client').onclick = () => agencyClientDialog(null,(client) => renderAgencyClient(client.id));
  bindAgencyClientLinks(); setActiveNav("profile");
}
function bindAgencyClientLinks() {
  screen.querySelectorAll('[data-open-agency-client]').forEach((button) => button.onclick = () => renderAgencyClient(button.dataset.openAgencyClient));
}
function renderAgencyClient(clientId,tab = "overview") {
  const client = agencyClientById(clientId); if (!client) return renderAgencyClients();
  accountPage = () => renderAgencyClient(clientId,tab);
  screen.innerHTML = `<div class="organization-page"><button class="back-button" id="client-back">← Клиенты агентства</button><div class="page-header-row"><div class="page-header"><h1>${organizationEscape(client.name)}</h1><p>ИНН: ${organizationEscape(client.inn || "Не указан")} · ${organizationEscape(client.note)}</p></div><button class="secondary-button" id="edit-agency-client">Изменить клиента</button></div>
    <nav class="agency-tabs" aria-label="Карточка клиента">${[["overview","Кампании и результаты"],["data","Данные для размещений"],["reports","Отчетность"]].map(([key,title]) => `<button class="secondary-button ${key === tab ? "active" : ""}" data-client-tab="${key}" aria-current="${key === tab ? "page" : "false"}">${title}</button>`).join("")}</nav>
    ${tab === "overview" ? renderAgencyClientOverview(client) : tab === "data" ? renderAgencyClientData(client) : renderAgencyClientReports(client)}</div>`;
  screen.querySelector('#client-back').onclick = renderAgencyClients;
  screen.querySelector('#edit-agency-client').onclick = () => agencyClientDialog(client,() => renderAgencyClient(clientId,tab));
  screen.querySelectorAll('[data-client-tab]').forEach((button) => button.onclick = () => renderAgencyClient(clientId,button.dataset.clientTab));
  screen.querySelectorAll('[data-client-campaign]').forEach((button) => button.onclick = () => renderCampaignManagement(button.dataset.clientCampaign));
  screen.querySelector('#new-client-campaign')?.addEventListener('click',() => {
    const scheme = agencyClientSchemes(client.id).find((item) => item.legalEntityId === currentLegalEntity("advertiser").id);
    startPlan(); Object.assign(campaignDraft,{advertiserMode:"client",agencyClientId:client.id,agencySchemeId:scheme?.id || null,endAdvertiserId:scheme?.advertiserId || null}); render("campaign-create-step1");
  });
  screen.querySelector('#add-client-advertiser')?.addEventListener('click',() => agencyAdvertiserDialog(client,null,() => renderAgencyClient(clientId,"data")));
  screen.querySelectorAll('[data-edit-advertiser]').forEach((button) => button.onclick = () => agencyAdvertiserDialog(client,agencyAdvertiser(button.dataset.editAdvertiser),() => renderAgencyClient(clientId,"data")));
  screen.querySelector('#add-client-scheme')?.addEventListener('click',() => agencySchemeDialog(client,null,() => renderAgencyClient(clientId,"data")));
  screen.querySelectorAll('[data-edit-scheme]').forEach((button) => button.onclick = () => agencySchemeDialog(client,agencySchemeById(button.dataset.editScheme),() => renderAgencyClient(clientId,"data")));
  screen.querySelectorAll('[data-edit-agency-report]').forEach((button) => button.onclick = () => {
    let report = currentAccount("advertiser").agencyReports.find((item) => item.id === button.dataset.editAgencyReport);
    if (!report && button.dataset.editAgencyReport.startsWith("new:")) report = {id:`report-new-${financeSequence++}`,schemeId:button.dataset.editAgencyReport.slice(4),period:"Декабрь 2026",status:"Нужны данные"};
    agencyReportDialog(client,report);
  });
  setActiveNav("profile");
}
function renderAgencyClientOverview(client) {
  const metrics = agencyMetrics(client.id);
  return `<div class="agency-metrics">${[["Рекламных кампаний",metrics.campaigns],["Расходы на размещения",`${formatNumber(metrics.spent)} ₽`],["Просмотры",formatNumber(metrics.views)]].map(([label,value]) => `<div class="panel"><small>${label}</small><strong>${value}</strong></div>`).join("")}</div>
    <section class="panel organization-panel"><div class="organization-heading"><h2>Рекламные кампании</h2><button class="primary-button" id="new-client-campaign">Создать РК для клиента</button></div>${agencyCampaigns(client.id).map((campaign) => {
      const scheme = agencySchemeById(campaignAgencySchemes[campaign.id]), entity = currentAccount("advertiser").legalEntities.find((item) => item.id === campaignLegalEntities[campaign.id]);
      return `<article class="organization-member"><div><strong>${organizationEscape(campaign.name)}</strong><small>${organizationEscape(agencyAdvertiser(scheme.advertiserId)?.name)} · ${mockData.campaignCreation.contentTypes[getCampaignManagement(campaign.id).contentType].label}</small><small>Создана ${campaign.createdAt} · ${organizationEscape(entity.name)} · ${campaign.status}</small><p>Расходы: ${formatNumber(agencyCampaignResults[campaign.id]?.spent || 0)} ₽ · Просмотры: ${formatNumber(agencyCampaignResults[campaign.id]?.views || 0)}</p></div><button class="secondary-button" data-client-campaign="${campaign.id}">Открыть РК</button></article>`;
    }).join("") || agencyEmpty("Кампаний пока нет. Создайте первую РК для этого клиента.")}</section>`;
}
function renderAgencyClientData(client) {
  return `<section class="panel organization-panel"><div class="organization-heading"><div><h2>Конечные рекламодатели</h2><p>Те, в чьих интересах выходит реклама. У одного клиента их может быть несколько.</p></div><button class="secondary-button" id="add-client-advertiser">Добавить рекламодателя</button></div>
    ${client.advertiserIds.map((id) => {const ad = agencyAdvertiser(id); return `<article class="organization-member"><div><strong>${organizationEscape(ad.name)}</strong><small>${organizationEscape(ad.kind)} · ${organizationEscape(ad.country)} · ИНН: ${organizationEscape(ad.inn || "Не указан")}</small>${agencyStatus(ad.inn ? "Основные сведения заполнены" : "Не указан ИНН",!!ad.inn)}</div><button class="secondary-button" data-edit-advertiser="${id}">Изменить</button></article>`;}).join("") || agencyEmpty("Добавьте рекламодателя, чтобы связать его с размещениями.")}</section>
    <section class="panel organization-panel"><div class="organization-heading"><div><h2>Данные для размещений</h2><p>Сохраненная связка рекламодателя, договорных данных и вашего платежного юрлица. Ее можно выбирать в нескольких РК.</p></div><button class="primary-button" id="add-client-scheme">Добавить связку</button></div>
    ${agencyClientSchemes(client.id).map((scheme) => `<article class="agency-scheme"><div class="organization-heading"><div><h3>${organizationEscape(scheme.title)}</h3>${agencyStatus(agencySchemeReady(scheme) ? "Данные заполнены" : "Нужно дополнить данные",agencySchemeReady(scheme))}</div><button class="secondary-button" data-edit-scheme="${scheme.id}">Изменить данные</button></div>${agencySchemeSummary(scheme)}</article>`).join("") || agencyEmpty("Связок пока нет. Можно сохранить черновик с неполными данными.")}</section>
    <p class="organization-hint">Здесь сохраняются реквизиты и связи. Полные тексты сторонних договоров, приложений и актов загружать не нужно. Если для отдельной проверки потребуется документ, мы запросим его с указанием причины.</p>`;
}
function agencySchemeSummary(scheme) {
  const entity = currentAccount("advertiser").legalEntities.find((item) => item.id === scheme.legalEntityId);
  return `<dl class="finance-details"><dt>Рекламодатель</dt><dd>${organizationEscape(agencyAdvertiser(scheme.advertiserId)?.name || "Не выбран")}</dd><dt>Изначальный договор</dt><dd>${organizationEscape(scheme.initialNumber || "Без номера")} · ${agencyDate(scheme.initialDate)} · ${organizationEscape(scheme.initialType || "Тип не указан")}</dd><dt>Исполнитель перед рекламодателем</dt><dd>${organizationEscape(scheme.ownExecutor ? entity?.name || "Не выбран" : scheme.executorName || "Не указан")}</dd>${!scheme.ownExecutor ? `<dt>Наш клиент</dt><dd>${organizationEscape(agencyClientById(scheme.clientId).name)}</dd><dt>Договор с клиентом</dt><dd>${organizationEscape(scheme.clientNumber || "Без номера")} · ${agencyDate(scheme.clientDate)} · ${organizationEscape(scheme.clientType || "Тип не указан")}</dd>` : ""}<dt>Расчеты с Pleiada</dt><dd>${organizationEscape(entity?.name || "Не выбрано")} · ${organizationEscape(entity?.contract || "Не указан")}</dd><dt>Клиентская отчетность</dt><dd>${scheme.reporter === "pleiada" ? "Передается через Pleiada" : "Агентство передает самостоятельно"}</dd></dl>`;
}
function agencyClientDialog(client,done) {
  const value = client || {name:"",inn:"",note:""};
  const modal = organizationDialog(client ? "Изменить клиента" : "Добавить клиента",`<label class="organization-field">Название клиента<input name="name" required value="${organizationEscape(value.name)}"></label><label class="organization-field">ИНН<input name="inn" value="${organizationEscape(value.inn)}"></label><label class="organization-field">Примечание<input name="note" value="${organizationEscape(value.note)}"></label>${!client ? '<label class="checkbox-row"><input name="isAdvertiser" type="checkbox" checked>Клиент сам является конечным рекламодателем</label>' : ""}<p class="organization-hint">Для начала достаточно названия. Данные для размещений можно дополнить позже. Отдельный вход и баланс не создаются.</p>`);
  modal.querySelector('form').onsubmit = (event) => {
    event.preventDefault(); const read = (name) => modal.querySelector(`[name="${name}"]`).value.trim();
    if (!read("name")) return;
    const saved = client || {id:`agency-client-new-${financeSequence++}`,advertiserIds:[]};
    Object.assign(saved,{name:read("name"),inn:read("inn"),note:read("note")});
    if (!client) {
      currentAccount("advertiser").agencyClients.push(saved);
      if (modal.querySelector('[name="isAdvertiser"]').checked) {const ad = {id:`advertiser-${financeSequence++}`,name:saved.name,inn:saved.inn,kind:"Юрлицо",country:"Россия"}; currentAccount("advertiser").endAdvertisers.push(ad); saved.advertiserIds.push(ad.id);}
    }
    modal.remove(); done(saved);
  };
}
function agencyAdvertiserDialog(client,advertiser,done) {
  const account = currentAccount("advertiser"), value = advertiser || {name:"",inn:"",kind:"Юрлицо",country:"Россия"};
  const existing = account.endAdvertisers.filter((ad) => !client.advertiserIds.includes(ad.id));
  const modal = organizationDialog(advertiser ? "Данные рекламодателя" : "Добавить рекламодателя",`${!advertiser && existing.length ? `<label class="organization-field">Из сохраненных рекламодателей<select name="existing"><option value="">Создать нового</option>${agencyOptions(existing)}</select></label>` : ""}<div id="advertiser-new-fields"><label class="organization-field">Название / ФИО<input name="name" required value="${organizationEscape(value.name)}"></label><label class="organization-field">Статус<select name="kind">${["Юрлицо","ИП","Физлицо"].map((kind) => `<option ${kind === value.kind ? "selected" : ""}>${kind}</option>`).join("")}</select></label><label class="organization-field">Страна<input name="country" value="${organizationEscape(value.country)}"></label><label class="organization-field">ИНН / иностранный идентификатор<input name="inn" value="${organizationEscape(value.inn)}"></label></div><p class="organization-hint">Заполняйте сведения для выбранного рекламодателя. Документы прикреплять не требуется.</p>`);
  modal.querySelector('[name="existing"]')?.addEventListener('change',(event) => {modal.querySelector('#advertiser-new-fields').hidden = !!event.target.value; modal.querySelector('[name="name"]').required = !event.target.value;});
  modal.querySelector('form').onsubmit = (event) => {
    event.preventDefault(); const existingId = modal.querySelector('[name="existing"]')?.value;
    if (existingId) client.advertiserIds.push(existingId);
    else {
      const read = (name) => modal.querySelector(`[name="${name}"]`).value.trim(); if (!read("name")) return;
      const saved = advertiser || {id:`advertiser-${financeSequence++}`}; Object.assign(saved,{name:read("name"),inn:read("inn"),kind:read("kind"),country:read("country")});
      if (!advertiser) {account.endAdvertisers.push(saved);client.advertiserIds.push(saved.id);}
    }
    modal.remove();done();
  };
}
function agencyContractFields(prefix,value,title) {
  const field = (key,label,type = "text") => `<label class="organization-field">${label}<input name="${prefix}${key}" type="${type}" value="${organizationEscape(value[prefix+key] || "")}"></label>`;
  return `<fieldset><legend>${title}</legend><div class="agency-form-grid">${field("Number","Номер (пусто, если без номера)")}${field("Date","Дата","date")}<label class="organization-field">Тип<select name="${prefix}Type"><option value="">Выберите тип</option>${["Услуги","Посредничество"].map((type) => `<option ${value[prefix+"Type"] === type ? "selected" : ""}>${type}</option>`).join("")}</select></label>${field("Subject","Предмет")}${field("Amount","Сумма, если предусмотрена, ₽","number")}<label class="organization-field">НДС<select name="${prefix}Vat">${["Без НДС","0%","5%","7%","10%","20%","22%"].map((vat) => `<option ${value[prefix+"Vat"] === vat ? "selected" : ""}>${vat}</option>`).join("")}</select></label></div></fieldset>`;
}
function agencySchemeDialog(client,scheme,done) {
  const account = currentAccount("advertiser"), value = scheme || {title:"",legalEntityId:currentLegalEntity("advertiser").id,advertiserId:client.advertiserIds[0],ownExecutor:true,reporter:"agency"};
  const modal = organizationDialog(scheme ? "Данные для размещений" : "Новая связка данных",`<label class="organization-field">Название связки<input name="title" value="${organizationEscape(value.title)}" placeholder="Например, Север · основной договор"></label><label class="organization-field">Наше юрлицо для расчетов с Pleiada<select name="legalEntityId">${agencyOptions(account.legalEntities,value.legalEntityId)}</select></label><p class="organization-hint" id="scheme-pleiada-contract"></p><label class="organization-field">Конечный рекламодатель<select name="advertiserId">${agencyOptions(client.advertiserIds.map(agencyAdvertiser),value.advertiserId,"Указать позже")}</select></label><button type="button" class="secondary-button" id="scheme-add-advertiser">Добавить рекламодателя</button>
    ${agencyContractFields("initial",value,"Изначальный договор рекламодателя")}
    <label class="checkbox-row"><input name="ownExecutor" type="checkbox" ${value.ownExecutor ? "checked" : ""}>Наше выбранное юрлицо — исполнитель перед рекламодателем</label>
    <div id="agency-intermediary-fields" ${value.ownExecutor ? "hidden" : ""}><label class="organization-field">Исполнитель перед рекламодателем<input name="executorName" value="${organizationEscape(value.executorName || "")}"></label><label class="organization-field">ИНН исполнителя<input name="executorInn" value="${organizationEscape(value.executorInn || "")}"></label><p class="organization-hint">Наш непосредственный клиент: ${organizationEscape(client.name)}. Остальных промежуточных участников перечислять не нужно.</p>${agencyContractFields("client",value,"Наш договор с непосредственным клиентом")}</div>
    <label class="organization-field">Кто передает клиентскую отчетность<select name="reporter"><option value="agency" ${value.reporter === "agency" ? "selected" : ""}>Агентство самостоятельно</option><option value="pleiada" ${value.reporter === "pleiada" ? "selected" : ""}>Через Pleiada</option></select></label><p class="organization-hint">Можно сохранить неполные данные и вернуться позже. Сохраняются только сведения для размещений и отчетности, без файлов сторонних договоров.</p>`);
  modal.classList.add("agency-wide-modal");
  if (scheme && Object.values(campaignAgencySchemes).includes(scheme.id)) {
    ["legalEntityId","advertiserId","ownExecutor","initialNumber","initialDate","initialType","executorName","executorInn","clientNumber","clientDate","clientType"].forEach((name) => {const field = modal.querySelector(`[name="${name}"]`);if (field) field.disabled = true;});
    modal.querySelector('#scheme-add-advertiser').hidden = true;
    const hint = document.createElement("p");hint.className = "organization-hint";hint.textContent = "Связка уже используется в РК. Для другого рекламодателя, юрлица или договора создайте новую связку.";
    modal.querySelector('[name="title"]').closest('label').after(hint);
  }
  const updateContract = () => {const entity = account.legalEntities.find((item) => item.id === modal.querySelector('[name="legalEntityId"]').value);modal.querySelector('#scheme-pleiada-contract').textContent = `Договор с Pleiada: ${entity.contract} · подставлен из вашего юрлица.`;}; updateContract();
  modal.querySelector('[name="legalEntityId"]').onchange = updateContract;
  modal.querySelector('[name="ownExecutor"]').onchange = (event) => {modal.querySelector('#agency-intermediary-fields').hidden = event.target.checked;};
  modal.querySelector('#scheme-add-advertiser').onclick = () => agencyAdvertiserDialog(client,null,() => {modal.querySelector('[name="advertiserId"]').innerHTML = agencyOptions(client.advertiserIds.map(agencyAdvertiser),client.advertiserIds.at(-1),"Указать позже");});
  modal.querySelector('form').onsubmit = (event) => {
    event.preventDefault(); const data = Object.fromEntries(new FormData(modal.querySelector('form')).entries());
    data.ownExecutor = modal.querySelector('[name="ownExecutor"]').checked;
    data.title = data.title.trim() || `${agencyAdvertiser(data.advertiserId)?.name || client.name} · договор`;
    if (data.ownExecutor) ["executorName","executorInn","clientNumber","clientDate","clientType","clientSubject","clientAmount","clientVat"].forEach((key) => delete data[key]);
    const saved = scheme || {id:`scheme-new-${financeSequence++}`,clientId:client.id}; Object.assign(saved,data);
    if (data.ownExecutor) ["executorName","executorInn","clientNumber","clientDate","clientType","clientSubject","clientAmount","clientVat"].forEach((key) => delete saved[key]);
    if (!scheme) account.agencySchemes.push(saved);
    modal.remove();done(saved);
  };
}
function renderAgencyClientReports(client) {
  const account = currentAccount("advertiser"), schemes = agencyClientSchemes(client.id);
  return `<section class="panel organization-panel"><h2>Клиентская отчетность</h2><p>Сведения по отношениям агентства с клиентом. Документы по вашим расчетам с Pleiada доступны в разделе «Платежи и документы» у соответствующего юрлица.</p>
    ${schemes.map((scheme) => {
      const reports = account.agencyReports.filter((item) => item.schemeId === scheme.id);
      return `<article class="agency-scheme"><h3>${organizationEscape(scheme.title)}</h3><p>${scheme.reporter === "agency" ? "Клиентские акты передает агентство самостоятельно. Загружать их в Pleiada не требуется." : "Клиентские сведения передаются через Pleiada. Нужны данные акта или отчета, без загрузки его полного текста."}</p>${scheme.reporter === "agency" ? agencyStatus("Передает агентство") : (reports.length ? reports : [{id:"",period:"Ноябрь 2026",status:"Нужны данные"}]).map((report) => `<div class="organization-member"><div><strong>${report.period}</strong><p>${report.number ? `Акт / отчет ${organizationEscape(report.number)} · ${agencyDate(report.date)} · ${formatNumber(Number(report.amount))} ₽` : "Не указаны реквизиты акта / отчета, период и суммы."}</p>${agencyStatus(report.status,report.status !== "Нужны данные")}${!agencySchemeReady(scheme) ? '<p class="finance-error">Не заполнены данные для размещений: проверьте рекламодателя и договоры.</p>' : ""}</div>${report.status !== "Передано" ? `<button class="secondary-button" data-edit-agency-report="${report.id || `new:${scheme.id}`}">Заполнить данные</button>` : ""}</div>`).join("")}</article>`;
    }).join("") || agencyEmpty("Сначала добавьте данные для размещений на соседней вкладке.")}</section>`;
}
function agencyReportDialog(client,report) {
  if (!report) return;
  const scheme = agencySchemeById(report.schemeId);
  const field = (name,label,type = "text") => `<label class="organization-field">${label}<input name="${name}" type="${type}" value="${organizationEscape(report[name] || "")}"></label>`;
  const modal = organizationDialog("Данные клиентского акта / отчета",`<p>${organizationEscape(scheme.title)} · ${report.period}</p><div class="agency-form-grid">${field("number","Номер (б/н, если без номера)")}${field("date","Дата документа","date")}${field("start","Начало периода","date")}${field("end","Конец периода","date")}${field("amount","Полная сумма с НДС, ₽","number")}${field("allocated","На размещения через Pleiada с НДС, ₽","number")}<label class="organization-field">НДС<select name="vat">${["Без НДС","0%","5%","7%","10%","20%","22%"].map((vat) => `<option ${report.vat === vat ? "selected" : ""}>${vat}</option>`).join("")}</select></label>${scheme.clientType === "Посредничество" || (scheme.ownExecutor && scheme.initialType === "Посредничество") ? field("remuneration","Вознаграждение посредника с НДС, ₽","number") : ""}</div><p class="organization-hint">Полный текст документа загружать не требуется. Сохранение данных не означает их отправку в ОРД.</p>`);
  modal.querySelector('[type="submit"]').textContent = "Сохранить данные";
  modal.querySelector('form').onsubmit = (event) => {
    event.preventDefault();Object.assign(report,Object.fromEntries(new FormData(modal.querySelector('form')).entries()));
    if (!currentAccount("advertiser").agencyReports.includes(report)) currentAccount("advertiser").agencyReports.push(report);
    report.status = report.number && report.date && report.start && report.end && report.amount && report.allocated && agencySchemeReady(scheme) ? "Готово к передаче" : "Нужны данные";
    modal.remove(); renderAgencyClient(client.id,"reports");
  };
}

function renderEndAdvertiserField() {
  const account = currentAccount("advertiser"), client = agencyClientById(campaignDraft.agencyClientId);
  const schemes = client ? agencyClientSchemes(client.id).filter((scheme) => scheme.legalEntityId === currentLegalEntity("advertiser").id) : [];
  if (!schemes.some((scheme) => scheme.id === campaignDraft.agencySchemeId)) {campaignDraft.agencySchemeId = null;campaignDraft.endAdvertiserId = null;}
  const scheme = agencySchemeById(campaignDraft.agencySchemeId);
  return `<div class="field"><label for="campaign-advertiser-mode">Для кого закупаем рекламу</label><select id="campaign-advertiser-mode"><option value="self" ${campaignDraft.advertiserMode !== "client" ? "selected" : ""}>Для своей организации</option><option value="client" ${campaignDraft.advertiserMode === "client" ? "selected" : ""}>Для клиента агентства</option></select></div>${campaignDraft.advertiserMode === "client" ? `<div class="field"><label for="campaign-agency-client">Клиент агентства</label><select id="campaign-agency-client">${agencyOptions(account.agencyClients,campaignDraft.agencyClientId,"Выберите клиента")}</select><button class="secondary-button agency-inline-button" type="button" id="add-draft-client">Добавить клиента</button></div>${client ? `<div class="field"><label for="campaign-agency-scheme">Данные для размещения</label><select id="campaign-agency-scheme">${agencyOptions(schemes,campaignDraft.agencySchemeId,"Указать позже")}</select><button class="secondary-button agency-inline-button" type="button" id="add-draft-scheme">Добавить связку данных</button>${scheme ? `<p class="field-hint">Рекламодатель: ${organizationEscape(agencyAdvertiser(scheme.advertiserId)?.name || "Не выбран")} · Договор: ${organizationEscape(scheme.initialNumber || "Без номера")} от ${agencyDate(scheme.initialDate)}</p>${agencyStatus(agencySchemeReady(scheme) ? "Данные заполнены" : "Нужно дополнить данные",agencySchemeReady(scheme))}` : '<p class="field-hint">Можно продолжить подбор. Данные потребуются перед отправкой заявок. Здесь доступны связки для юрлица, выбранного рядом с балансом.</p>'}</div>` : ""}` : ""}`;
}
function bindEndAdvertiserField() {
  screen.querySelector('#campaign-advertiser-mode').onchange = (event) => {saveStep1Fields();campaignDraft.advertiserMode = event.target.value;if (event.target.value === "self") Object.assign(campaignDraft,{agencyClientId:null,agencySchemeId:null,endAdvertiserId:null});render("campaign-create-step1");};
  screen.querySelector('#campaign-agency-client')?.addEventListener('change',(event) => {saveStep1Fields();campaignDraft.agencyClientId = event.target.value || null;campaignDraft.agencySchemeId = null;campaignDraft.endAdvertiserId = null;render("campaign-create-step1");});
  screen.querySelector('#campaign-agency-scheme')?.addEventListener('change',(event) => {campaignDraft.agencySchemeId = event.target.value || null;campaignDraft.endAdvertiserId = agencySchemeById(event.target.value)?.advertiserId || null;saveStep1Fields();render("campaign-create-step1");});
  screen.querySelector('#add-draft-client')?.addEventListener('click',() => {saveStep1Fields();agencyClientDialog(null,(client) => {Object.assign(campaignDraft,{agencyClientId:client.id,agencySchemeId:null,endAdvertiserId:null});render("campaign-create-step1");});});
  screen.querySelector('#add-draft-scheme')?.addEventListener('click',() => {saveStep1Fields();agencySchemeDialog(agencyClientById(campaignDraft.agencyClientId),null,(scheme) => {Object.assign(campaignDraft,{agencySchemeId:scheme.id,endAdvertiserId:scheme.advertiserId || null});render("campaign-create-step1");});});
  screen.querySelector('#campaign-next').addEventListener('click',(event) => {if (campaignDraft.advertiserMode === "client" && !campaignDraft.agencyClientId) {event.stopImmediatePropagation();const select = screen.querySelector('#campaign-agency-client');select.setCustomValidity('Выберите клиента агентства.');select.reportValidity();}}, {capture:true});
}
