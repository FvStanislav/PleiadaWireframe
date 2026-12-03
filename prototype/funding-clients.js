// Fixed funding sources and refundable amounts illustrate the UI, not settlement rules.
let financeSequence = 1;
const campaignEndAdvertisers = {"campaign-1":"client-1","campaign-2":"client-2","campaign-3":null};
organizations.forEach((account) => {
  account.endAdvertisers = account.workspace === "advertiser" ? [
    {id:"client-1",name:"Мебельный бренд «Север»",inn:"Тестовый ИНН 1",note:"Клиент агентства"},
    {id:"client-2",name:"Сеть «Дом»",inn:"Тестовый ИНН 2",note:"Клиент агентства"}
  ] : [];
  account.legalEntities.forEach((entity,index) => {
    entity.inn = `Тестовый ИНН ${index + 1}`;
    entity.contractDate = "01.11.2026";
    entity.refundRequests = [];
    entity.fundingSources = account.workspace === "advertiser" ? [
      {id:`${entity.id}-fund-1`,number:`Платёж № ${index*10+12}`,date:"02.12.2026",amount:50000,refundableAmount:20000,payerName:entity.name,legalEntityId:entity.id,contract:entity.contract,bank:"Банк А",sourceAccount:`4070281000000000000${index+1}`},
      {id:`${entity.id}-fund-2`,number:`Платёж № ${index*10+11}`,date:"01.12.2026",amount:30000,refundableAmount:10000,payerName:entity.name,legalEntityId:entity.id,contract:entity.contract,bank:"Банк Б",sourceAccount:`4070281000000000001${index+1}`}
    ] : [];
    if (account.workspace === "advertiser") entity.transactions = entity.fundingSources.map((source) => ({date:source.date,description:`Пополнение · ${source.number}`,amount:source.amount,sourceId:source.id}));
  });
});
function financeDate() { return new Date().toLocaleDateString("ru-RU"); }
function entityRefunds(entity) { return entity.refundRequests || (entity.refundRequests=[]); }
function renderFundingBilling(workspace) {
  const entity = currentLegalEntity(workspace);
  accountPage = () => renderFundingBilling(workspace);
  screen.innerHTML = `<div class="organization-page"><div class="page-header"><h1>Платежи и документы</h1><p>${organizationEscape(entity.name)} · ${organizationEscape(entity.contract)}</p></div>
    <section class="panel organization-panel"><div class="organization-heading"><div><h2>Баланс: ${formatNumber(entity.balance)} ₽</h2><p>Расчёты и отчётность по выбранному юрлицу и договору.</p></div>${workspace === "advertiser" ? '<button class="primary-button" id="request-funding-invoice">Пополнить баланс</button>' : ""}</div></section>
    ${workspace === "advertiser" ? `<section class="panel organization-panel"><h2>Зачисленные пополнения</h2><p class="organization-hint">Возврат возможен только тому же юрлицу на счёт, с которого поступил платёж.</p>
      ${(entity.fundingSources || []).map((source) => {
        const pending = entityRefunds(entity).some((request) => request.sourceId === source.id);
        return `<article class="funding-source"><div><strong>${organizationEscape(source.number)} · ${source.date} · ${formatNumber(source.amount)} ₽</strong><dl class="finance-details"><dt>Плательщик</dt><dd>${organizationEscape(source.payerName)}</dd><dt>Договор</dt><dd>${organizationEscape(source.contract)}</dd><dt>Банк отправителя</dt><dd>${organizationEscape(source.bank)}</dd><dt>Исходный счёт</dt><dd>${organizationEscape(source.sourceAccount)}</dd><dt>Доступно к возврату</dt><dd>${formatNumber(source.refundableAmount)} ₽</dd></dl></div><button class="secondary-button" data-refund-source="${source.id}" ${pending || source.refundableAmount <= 0 ? "disabled" : ""}>${pending ? "Заявка на возврат подана" : "Оформить возврат"}</button></article>`;
      }).join("") || '<p>Зачисленных пополнений пока нет.</p>'}</section>
      <section class="panel organization-panel"><h2>Заявки на возврат</h2>${entityRefunds(entity).map((request) => `<article class="organization-legal-entity"><strong>${organizationEscape(request.number)} · ${formatNumber(request.amount)} ₽ · Подана</strong><small>${organizationEscape(request.payerName)} · ${organizationEscape(request.contract)}</small><small>Счёт: ${organizationEscape(request.sourceAccount)} · ${organizationEscape(request.bank)}</small><small>Исходное пополнение: ${organizationEscape(request.sourceNumber)} от ${organizationEscape(request.sourceDate)}</small></article>`).join("") || '<p>Заявок пока нет.</p>'}</section>` : ""}
    <section class="panel organization-panel"><h2>Транзакции</h2>${entity.transactions.length ? `<table class="account-table"><thead><tr><th>Дата</th><th>Операция</th><th>Сумма</th></tr></thead><tbody>${entity.transactions.map((item) => `<tr><td>${organizationEscape(item.date)}</td><td>${organizationEscape(item.description)}</td><td>${formatNumber(item.amount)} ₽</td></tr>`).join("")}</tbody></table>` : '<p>Операций пока нет.</p>'}</section>
    <section class="panel organization-panel"><h2>Документы</h2>${entity.documents.map((item,index) => `<div class="organization-legal-entity">${organizationEscape(item.name)} · ${organizationEscape(item.date)}${item.kind === "funding-invoice" ? ` · Ожидает оплаты <button class="secondary-button" data-view-invoice="${index}">Открыть</button>` : ""}</div>`).join("") || '<p>Документов пока нет.</p>'}</section></div>`;
  screen.querySelector('#request-funding-invoice')?.addEventListener('click',()=>fundingInvoiceDialog(entity,workspace));
  screen.querySelectorAll('[data-refund-source]').forEach((button)=>button.onclick=()=>refundSourceDialog(entity,entity.fundingSources.find((source)=>source.id===button.dataset.refundSource),workspace));
  screen.querySelectorAll('[data-view-invoice]').forEach((button)=>button.onclick=()=>showFundingInvoice(entity.documents[Number(button.dataset.viewInvoice)]));
}
function fixedFinanceDetails(entity) {
  return `<dl class="finance-details"><dt>Юридическое лицо</dt><dd>${organizationEscape(entity.name)}</dd><dt>Договор</dt><dd>${organizationEscape(entity.contract)}</dd></dl>`;
}
function fundingInvoiceDialog(entity,workspace) {
  if (entity.contract === "Не указан") return;
  const modal = organizationDialog("Пополнить баланс", `${fixedFinanceDetails(entity)}<label class="organization-field">Сумма, ₽<input name="amount" type="number" min="1" step="0.01" required></label><p class="organization-hint">Баланс пополнится после поступления оплаты. Юрлицо и фактический счёт отправителя будут сохранены в зачисленном платеже.</p>`);
  modal.querySelector('[type="submit"]').textContent="Запросить счёт";
  modal.querySelector('form').onsubmit=(event)=>{
    event.preventDefault();
    const amount=Number(modal.querySelector('[name="amount"]').value);
    if (!Number.isFinite(amount) || amount<=0) return;
    const invoice={name:`Счёт на пополнение № ${financeSequence++}`,date:financeDate(),kind:"funding-invoice",amount,payerName:entity.name,legalEntityId:entity.id,contract:entity.contract};
    entity.documents.push(invoice);
    modal.remove(); legalContext[workspace]=entity.id;updateLegalHeader(workspace);renderFundingBilling(workspace);showFundingInvoice(invoice);
  };
}
function showFundingInvoice(invoice) {
  const modal=organizationDialog(organizationEscape(invoice.name),`<dl class="finance-details"><dt>Плательщик</dt><dd>${organizationEscape(invoice.payerName)}</dd><dt>Договор</dt><dd>${organizationEscape(invoice.contract)}</dd><dt>Сумма</dt><dd>${formatNumber(invoice.amount)} ₽</dd><dt>Статус</dt><dd>Ожидает оплаты</dd></dl><p>Баланс ещё не изменился.</p>`);
  modal.querySelector('[type="submit"]').textContent="Закрыть";
  modal.querySelector('form').onsubmit=(event)=>{event.preventDefault();modal.remove();};
}
function refundSourceDialog(entity,source,workspace) {
  if (!source || source.legalEntityId!==entity.id || entityRefunds(entity).some((request)=>request.sourceId===source.id)) return;
  const modal=organizationDialog("Возврат по исходному платежу",`<dl class="finance-details"><dt>Получатель возврата</dt><dd>${organizationEscape(source.payerName)}</dd><dt>Договор</dt><dd>${organizationEscape(source.contract)}</dd><dt>Банк</dt><dd>${organizationEscape(source.bank)}</dd><dt>Счёт возврата</dt><dd>${organizationEscape(source.sourceAccount)}</dd><dt>Исходный платёж</dt><dd>${organizationEscape(source.date)} · ${formatNumber(source.amount)} ₽</dd></dl><label class="organization-field">Сумма возврата, ₽<input name="amount" type="number" min="0.01" max="${source.refundableAmount}" step="0.01" required value="${source.refundableAmount}"></label><p class="organization-hint">Доступно по этому платежу: ${formatNumber(source.refundableAmount)} ₽. Получатель и счёт берутся из исходного пополнения и не изменяются.</p><p class="finance-error" role="alert"></p>`);
  modal.querySelector('[type="submit"]').textContent="Подать заявку на возврат";
  modal.querySelector('form').onsubmit=(event)=>{
    event.preventDefault();const amount=Number(modal.querySelector('[name="amount"]').value);
    if (!Number.isFinite(amount) || amount<=0 || amount>source.refundableAmount) {modal.querySelector('.finance-error').textContent="Укажите сумму в пределах доступного возврата.";return;}
    if (entityRefunds(entity).some((request)=>request.sourceId===source.id)) return;
    entityRefunds(entity).push({number:`Возврат № ${financeSequence++}`,sourceId:source.id,sourceNumber:source.number,sourceDate:source.date,legalEntityId:entity.id,payerName:source.payerName,sourceAccount:source.sourceAccount,bank:source.bank,contract:source.contract,amount});
    modal.remove();legalContext[workspace]=entity.id;updateLegalHeader(workspace);renderFundingBilling(workspace);
  };
}

function renderAgencyClientsSummary(account) {
  if (account.workspace!=="advertiser") return "";
  return `<section class="panel organization-panel"><div class="organization-heading"><div><h2>Клиенты агентства</h2><p>Конечные рекламодатели находятся на вашем аккаунте, отдельно от собственных юрлиц и балансов.</p><small>Рекламодателей: ${account.endAdvertisers.length}</small></div><button class="primary-button" id="open-agency-clients">Перейти к клиентам</button></div></section>`;
}
function renderAgencyClients() {
  const account=currentAccount("advertiser");accountPage=()=>renderAgencyClients();
  screen.innerHTML=`<div class="organization-page"><button class="back-button" id="clients-back">← Аккаунт организации</button><div class="page-header-row"><div class="page-header"><h1>Клиенты агентства</h1><p>Конечные рекламодатели, для которых вы закупаете рекламу.</p></div><button class="primary-button" id="add-agency-client">Добавить рекламодателя</button></div>
    <div class="panel organization-panel">${account.endAdvertisers.map((client)=>`<article class="organization-member"><div><strong>${organizationEscape(client.name)}</strong><small>ИНН: ${organizationEscape(client.inn || "Не указан")}</small>${client.note?`<p>${organizationEscape(client.note)}</p>`:""}<small>РК: ${mockData.campaigns.filter((campaign)=>campaignEndAdvertisers[campaign.id]===client.id).map((campaign)=>organizationEscape(campaign.name)).join(", ") || "пока нет"}</small></div><button class="secondary-button" data-edit-client="${client.id}">Открыть карточку</button></article>`).join("") || '<p>Рекламодателей пока нет.</p>'}</div></div>`;
  screen.querySelector('#clients-back').onclick=()=>renderOrganizations("advertiser");
  screen.querySelector('#add-agency-client').onclick=()=>agencyClientDialog(null,renderAgencyClients);
  screen.querySelectorAll('[data-edit-client]').forEach((button)=>button.onclick=()=>agencyClientDialog(account.endAdvertisers.find((client)=>client.id===button.dataset.editClient),renderAgencyClients));
  setActiveNav("profile");
}
function agencyClientDialog(client,done) {
  const value=client || {name:"",inn:"",note:""};
  const modal=organizationDialog(client?"Конечный рекламодатель":"Добавить рекламодателя",`<label class="organization-field">Название<input name="name" required value="${organizationEscape(value.name)}"></label><label class="organization-field">ИНН<input name="inn" value="${organizationEscape(value.inn)}"></label><label class="organization-field">Примечание<input name="note" value="${organizationEscape(value.note)}"></label><p class="organization-hint">Карточка клиента хранится на аккаунте агентства. Отдельный вход и баланс не создаются.</p>`);
  modal.querySelector('form').onsubmit=(event)=>{event.preventDefault();const name=modal.querySelector('[name="name"]').value.trim();if(!name)return;const data={name,inn:modal.querySelector('[name="inn"]').value.trim(),note:modal.querySelector('[name="note"]').value.trim()};let saved=client;if(client)Object.assign(client,data);else {saved={id:`client-${Date.now()}-${financeSequence++}`,...data};currentAccount("advertiser").endAdvertisers.push(saved);}modal.remove();done(saved);};
}
function renderEndAdvertiserField() {
  const clients=currentAccount("advertiser").endAdvertisers;
  return `<div class="field"><label for="campaign-advertiser-mode">Для кого закупаем рекламу</label><select id="campaign-advertiser-mode"><option value="self" ${campaignDraft.advertiserMode!=="client"?"selected":""}>Для своей организации</option><option value="client" ${campaignDraft.advertiserMode==="client"?"selected":""}>Для клиента агентства</option></select></div>
    ${campaignDraft.advertiserMode==="client"?`<div class="field"><label for="campaign-end-advertiser">Конечный рекламодатель</label><select id="campaign-end-advertiser"><option value="">Выберите рекламодателя</option>${clients.map((client)=>`<option value="${client.id}" ${campaignDraft.endAdvertiserId===client.id?"selected":""}>${organizationEscape(client.name)}</option>`).join("")}</select><button class="secondary-button" type="button" id="add-draft-client">Добавить рекламодателя</button><p class="field-hint">Платёжное юрлицо выбирается отдельно в шапке кабинета.</p></div>`:""}`;
}
function bindEndAdvertiserField() {
  screen.querySelector('#campaign-advertiser-mode').onchange=(event)=>{saveStep1Fields();campaignDraft.advertiserMode=event.target.value;if(event.target.value==="self")campaignDraft.endAdvertiserId=null;render("campaign-create-step1");};
  screen.querySelector('#campaign-end-advertiser')?.addEventListener('change',(event)=>{campaignDraft.endAdvertiserId=event.target.value || null;event.target.setCustomValidity('');});
  screen.querySelector('#add-draft-client')?.addEventListener('click',()=>{saveStep1Fields();agencyClientDialog(null,(client)=>{campaignDraft.endAdvertiserId=client.id;render("campaign-create-step1");});});
  screen.querySelector('#campaign-next').addEventListener('click',(event)=>{if(campaignDraft.advertiserMode==="client"&&!campaignDraft.endAdvertiserId){event.stopImmediatePropagation();screen.querySelector('#campaign-end-advertiser').setCustomValidity('Выберите конечного рекламодателя.');screen.querySelector('#campaign-end-advertiser').reportValidity();}}, {capture:true});
}
function legalEntityForm(account,workspace) {
  const modal=organizationDialog("Юрлицо и договор",`<label class="organization-field">Название юрлица<input name="name" required></label><label class="organization-field">ИНН<input name="inn"></label><label class="organization-field">Номер договора с Pleiada<input name="contract" required></label><label class="organization-field">Дата договора<input name="contractDate" type="date"></label>`);
  modal.querySelector('form').onsubmit=(event)=>{event.preventDefault();const name=modal.querySelector('[name="name"]').value.trim(),contract=modal.querySelector('[name="contract"]').value.trim();if(!name||!contract)return;account.legalEntities.push({id:`legal-${Date.now()}`,name,inn:modal.querySelector('[name="inn"]').value.trim(),contract,contractDate:modal.querySelector('[name="contractDate"]').value,balance:0,transactions:[],documents:[],fundingSources:[],refundRequests:[]});modal.remove();renderOrganizations(workspace);};
}
