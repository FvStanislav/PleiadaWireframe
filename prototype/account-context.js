// Session fixtures for legal context and contacts; no real authentication or settlement.
let accountPage = () => render("campaigns");
const legalContext = { advertiser: "legal-ad-1", publisher: "legal-pub-1" };
const topicContactAssignments = {};
const campaignLegalEntities = { "campaign-1": "legal-ad-1", "campaign-2": "legal-ad-2", "campaign-3": "legal-ad-1" };
organizations.forEach((account) => {
  account.ownerId = account.currentMemberId;
  account.legalEntities = account.legalEntities.map((name, index) => ({
    id: `legal-${account.workspace === "advertiser" ? "ad" : "pub"}-${index + 1}`, name,
    balance: account.workspace === "advertiser" ? (index ? 320000 : 1250000) : 180000,
    contract: index ? "Договор № 02" : "Договор № 01",
    transactions: [{ date: "02.12.2026", description: account.workspace === "advertiser" ? "Пополнение" : "Начисление за размещение", amount: index ? 100000 : 50000 }],
    documents: [{ name: index ? "Счёт № 102" : "Акт № 101", date: "02.12.2026" }]
  }));
  if (account.workspace === "publisher") account.legalEntities.push({id:"legal-pub-2", name:"ИП Петров", balance:42000, contract:"Договор № 02", transactions:[{date:"01.12.2026",description:"Начисление за размещение",amount:12000}], documents:[{name:"Акт № 202",date:"01.12.2026"}]});
  account.contacts = [{ id: `${account.id}-general`, name: "Общий контакт", general: true, memberIds: account.members.map((member) => member.id), legalEntityIds: [], channels: [] }];
});

function currentAccount(workspace = document.body.dataset.workspace === "publisher" ? "publisher" : "advertiser") {
  return organizations.find((account) => account.id === organizationView[workspace]);
}
function currentLegalEntity(workspace) {
  const account = currentAccount(workspace);
  return account.legalEntities.find((entity) => entity.id === legalContext[account.workspace]) || account.legalEntities[0];
}
function accountChannelNames(account) {
  if (account.workspace === "publisher") return [...new Set(publisherRequests.map((item) => item.channel))];
  return [];
}
function updateLegalHeader(workspace) {
  const account = currentAccount(workspace);
  const entity = currentLegalEntity(workspace);
  const root = document.querySelector("#legal-context");
  root.innerHTML = `<label class="legal-header-label">Юрлицо<select id="active-legal-entity" aria-label="Текущее юридическое лицо">${account.legalEntities.map((item) => `<option value="${item.id}" ${item.id === entity.id ? "selected" : ""}>${organizationEscape(item.name)}</option>`).join("")}</select></label>`;
  const balance = document.querySelector("#account-balance") || document.querySelector(".account-balance");
  if (balance) balance.textContent = `${formatNumber(entity.balance)} ₽`;
  root.querySelector("select").onchange = (event) => {
    if (typeof saveStep1Fields === "function") saveStep1Fields();
    if (typeof saveStep2Fields === "function") saveStep2Fields();
    legalContext[workspace] = event.target.value;
    if (document.querySelector(".wizard-header")) campaignDraft.legalEntityId = event.target.value;
    updateLegalHeader(workspace);
    accountPage();
  };
}
function renderAccountBilling(workspace) {
  const entity = currentLegalEntity(workspace);
  accountPage = () => renderAccountBilling(workspace);
  screen.innerHTML = `<div class="organization-page"><div class="page-header"><h1>Платежи и документы</h1><p>${organizationEscape(entity.name)} · ${organizationEscape(entity.contract)}</p></div>
    <section class="panel organization-panel"><h2>Баланс: ${formatNumber(entity.balance)} ₽</h2><p>Операции и документы выбранного юридического лица.</p></section>
    <section class="panel organization-panel"><h2>Транзакции</h2>${entity.transactions.length ? `<table class="account-table"><thead><tr><th>Дата</th><th>Операция</th><th>Сумма</th></tr></thead><tbody>${entity.transactions.map((item) => `<tr><td>${item.date}</td><td>${item.description}</td><td>${formatNumber(item.amount)} ₽</td></tr>`).join("")}</tbody></table>` : '<p>Операций пока нет.</p>'}</section>
    <section class="panel organization-panel"><h2>Документы</h2>${entity.documents.map((item) => `<div class="organization-legal-entity">${organizationEscape(item.name)} · ${item.date}</div>`).join("") || '<p>Документов пока нет.</p>'}</section></div>`;
}
function renderCampaignLegalContext(campaignId) {
  const account = currentAccount("advertiser");
  const entity = account.legalEntities.find((entity) => entity.id === campaignLegalEntities[campaignId]);
  if (!entity) return "";
  const different = legalContext.advertiser !== entity.id;
  return `<div class="campaign-legal-context"><strong>Юрлицо РК: ${organizationEscape(entity.name)}</strong><span>${organizationEscape(entity.contract)} · Баланс: ${formatNumber(entity.balance)} ₽</span>${different ? `<p>В шапке выбрано другое юрлицо. Сторона расчётов этой РК остаётся прежней.</p><button class="secondary-button" id="use-campaign-legal">Переключиться на юрлицо РК</button>` : ""}</div>`;
}

function renderAccountContacts(account) {
  return `<section class="panel organization-panel"><div class="organization-heading"><div><h2>Контакты для связи</h2><p>Используйте общий контакт или разделяйте общение по юрлицам, каналам и командам. Баланс и документы относятся к юрлицу, а переписка — к паре контактов.</p></div><button class="primary-button" id="add-account-contact">Добавить контакт</button></div>
    ${account.contacts.map((contact) => `<article class="organization-member"><div><strong>${organizationEscape(contact.name)}</strong><small>${contact.general ? "По умолчанию для всей организации" : `Юрлица: ${contact.legalEntityIds.length ? contact.legalEntityIds.map((id) => organizationEscape(account.legalEntities.find((entity) => entity.id === id)?.name || "")).join(", ") : "все"} · Каналы: ${contact.channels.length ? contact.channels.map(organizationEscape).join(", ") : "все"}`}</small><small>Сотрудники: ${contact.memberIds.map((id) => organizationEscape(account.members.find((member) => member.id === id)?.name || "")).join(", ") || "не назначены"}</small></div><button class="secondary-button" data-edit-contact="${contact.id}">Настроить</button></article>`).join("")}</section>`;
}
function bindAccountContacts(account, workspace) {
  screen.querySelector("#add-account-contact").onclick = () => accountContactDialog(account, null, workspace);
  screen.querySelectorAll("[data-edit-contact]").forEach((button) => { button.onclick = () => accountContactDialog(account, account.contacts.find((contact) => contact.id === button.dataset.editContact), workspace); });
}
function accountContactDialog(account, contact, workspace) {
  const value = contact || {name:"", memberIds:[], legalEntityIds:[], channels:[]};
  const choices = (name, items, selected) => items.map((item) => `<label class="checkbox-row"><input type="checkbox" name="${name}" value="${organizationEscape(item.id)}" ${selected.includes(item.id) ? "checked" : ""}>${organizationEscape(item.name)}</label>`).join("");
  const modal = organizationDialog(contact ? "Настроить контакт" : "Новый контакт для связи", `
    <label class="organization-field">Название контакта<input name="name" required value="${organizationEscape(value.name)}"></label>
    <fieldset><legend>Сотрудники</legend>${choices("member", account.members, value.memberIds)}</fieldset>
    ${value.general ? '<p>Общий контакт подходит для всех юрлиц и каналов.</p>' : `<fieldset><legend>Юридические лица</legend><p class="organization-hint">Без ограничения, если ничего не выбрано.</p>${choices("legal", account.legalEntities, value.legalEntityIds)}</fieldset>${account.workspace === "publisher" ? `<fieldset><legend>Каналы</legend><p class="organization-hint">Без ограничения, если ничего не выбрано.</p>${choices("channel", accountChannelNames(account).map((name) => ({id:name,name})), value.channels)}</fieldset>` : ""}`}`);
  modal.querySelector("form").onsubmit = (event) => {
    event.preventDefault();
    const name = modal.querySelector('[name="name"]').value.trim();
    if (!name) return;
    const checked = (name) => Array.from(modal.querySelectorAll(`[name="${name}"]:checked`)).map((input) => input.value);
    const data = {name, memberIds:checked("member"), legalEntityIds:checked("legal"), channels:checked("channel")};
    if (contact) Object.assign(contact,data); else account.contacts.push({id:`contact-${Date.now()}`, general:false, ...data});
    modal.remove(); renderOrganizations(workspace);
  };
}

const originalAccountRender = render;
render = function(name) {
  accountPage = () => render(name);
  if (name === "billing") { renderAccountBilling("advertiser"); setActiveNav(name); return; }
  originalAccountRender(name);
};
const originalAccountPublisherRender = renderPublisherScreen;
renderPublisherScreen = function(key) {
  accountPage = () => renderPublisherScreen(key);
  if (key === "publisher-billing") { renderPublisherSidebar(key); renderAccountBilling("publisher"); return; }
  originalAccountPublisherRender(key);
};
renderCounterpartyIdentity("advertiser");

function baseChatParty(topic) { return chatParties.find((party) => party.id === topic.partyId); }
function availableTopicContacts(account, topic, side) {
  if (!account) return [{id:"external-general",name:"Общий контакт",general:true,memberIds:[]}];
  const legalId = side === "advertiser" ? topic.advertiserLegalEntityId : topic.publisherLegalEntityId;
  return account.contacts.filter((contact) => contact.general || ((!contact.legalEntityIds.length || contact.legalEntityIds.includes(legalId)) && (!contact.channels.length || contact.channels.includes(topic.channel))));
}
function topicContactPair(topic) {
  if (topicContactAssignments[topic.id]) return topicContactAssignments[topic.id];
  const party = baseChatParty(topic);
  const pick = (side) => {
    const account = organizations.find((account) => account.id === party[`${side}OrganizationId`]);
    const contacts = availableTopicContacts(account,topic,side);
    return (contacts.find((contact) => !contact.general) || contacts[0]).id;
  };
  return {advertiser:pick("advertiser"),publisher:pick("publisher")};
}
function conversationIdForTopic(topic) {
  const pair = topicContactPair(topic);
  return `${topic.partyId}::${pair.advertiser}::${pair.publisher}`;
}
function conversationContact(party, side) {
  const account = organizations.find((account) => account.id === party[`${side}OrganizationId`]);
  return account?.contacts.find((contact) => contact.id === party[`${side}ContactId`]) || {name:"Общий контакт",general:true};
}
function conversationContactCaption(party) {
  return `${conversationContact(party,"advertiser").name} ↔ ${conversationContact(party,"publisher").name}`;
}
function canUseConversationContact(account, contact) {
  const member = account.members.find((member) => member.id === account.currentMemberId);
  return member?.id === account.ownerId || Boolean(member?.permissions.chatHistory && contact.memberIds?.includes(member.id));
}
function placementContactSummary(placementId) {
  const topic = chatAllTopics().find((topic) => topic.placementId === placementId);
  if (!topic) return "";
  const pair = topicContactPair(topic);
  const base = baseChatParty(topic);
  const party = {...base,advertiserContactId:pair.advertiser,publisherContactId:pair.publisher};
  return `Связь: ${organizationEscape(conversationContactCaption(party))}`;
}
function beginContactForTopic(workspace, topic) {
  if (!topic.requestSent) return;
  const base = baseChatParty(topic);
  if (!base || !chatBelongsToCurrentOrganization(base,workspace)) return;
  const own = currentAccount(workspace);
  const otherSide = workspace === "advertiser" ? "publisher" : "advertiser";
  const other = organizations.find((account) => account.id === base[`${otherSide}OrganizationId`]);
  const ownContacts = availableTopicContacts(own,topic,workspace).filter((contact) => canUseConversationContact(own,contact));
  const otherContacts = availableTopicContacts(other,topic,otherSide);
  if (!ownContacts.length) {
    const modal = organizationDialog("Нет доступа к переписке", '<p>Для этого размещения вам не назначен подходящий контакт. Обратитесь к владельцу аккаунта.</p>');
    modal.querySelector("form").onsubmit = (event) => {event.preventDefault();modal.remove();};
    return;
  }
  const open = (ownId,otherId) => {
    topicContactAssignments[topic.id] = {...topicContactPair(topic),[workspace]:ownId,[otherSide]:otherId};
    const pair = topicContactAssignments[topic.id];
    const id = conversationIdForTopic(topic);
    if (!chatParties.some((party) => party.id === id)) chatParties.push({...base,id,basePartyId:base.id,isConversation:true,advertiserContactId:pair.advertiser,publisherContactId:pair.publisher});
    openChatInSection(workspace,id,topic.id);
  };
  const selected = topicContactPair(topic);
  if (ownContacts.length === 1 && otherContacts.length === 1) {open(ownContacts[0].id,otherContacts[0].id);return;}
  const options = (contacts,id) => contacts.map((contact) => `<option value="${contact.id}" ${id === contact.id ? "selected" : ""}>${organizationEscape(contact.name)}</option>`).join("");
  const modal = organizationDialog("Связаться по размещению", `<p>${organizationEscape(topic.channel)} · ${organizationEscape(topic.label)}</p><label class="organization-field">От нашего контакта<select name="own">${options(ownContacts,selected[workspace])}</select></label><label class="organization-field">Контакт контрагента<select name="other">${options(otherContacts,selected[otherSide])}</select></label><p class="organization-hint">Откроется общая переписка выбранных контактов со ссылкой на размещение. Сообщение не отправится автоматически.</p>`);
  modal.querySelector('[type="submit"]').textContent = "Связаться";
  modal.querySelector("form").onsubmit = (event) => {event.preventDefault();const ownId=modal.querySelector('[name="own"]').value;const otherId=modal.querySelector('[name="other"]').value;modal.remove();open(ownId,otherId);};
}

const originalLegalPublisherDetail = renderPublisherRequestDetail;
renderPublisherRequestDetail = function(requestId, panel = "") {
  originalLegalPublisherDetail(requestId,panel);
  accountPage = () => renderPublisherRequestDetail(requestId,panel);
  const entity = currentAccount("publisher").legalEntities.find((entity) => entity.id === (requestId === "request-2" ? "legal-pub-2" : "legal-pub-1"));
  if (!entity) return;
  const node = document.createElement("div");
  node.className = "campaign-legal-context";
  node.innerHTML = `<strong>Юрлицо размещения: ${organizationEscape(entity.name)}</strong><span>${organizationEscape(entity.contract)} · Баланс: ${formatNumber(entity.balance)} ₽</span>${legalContext.publisher !== entity.id ? '<p>Переключение юрлица в шапке не меняет сторону расчётов этого размещения.</p><button class="secondary-button" id="use-request-legal">Переключиться на юрлицо размещения</button>' : ""}`;
  screen.querySelector(".publisher-detail-heading").after(node);
  const topic = chatAllTopics().find((topic) => topic.requestId === requestId);
  if (topic) {
    const pair = topicContactPair(topic);
    const party = {...baseChatParty(topic), advertiserContactId:pair.advertiser, publisherContactId:pair.publisher};
    node.insertAdjacentHTML("beforeend", `<small>Связь: ${organizationEscape(conversationContactCaption(party))}</small>`);
  }
  node.querySelector("button")?.addEventListener("click", () => {legalContext.publisher=entity.id;updateLegalHeader("publisher");renderPublisherRequestDetail(requestId,panel);});
};
