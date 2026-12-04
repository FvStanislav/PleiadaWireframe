// Fixed funding sources illustrate the UI; settlement is outside the prototype.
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
    entity.fundingSources = account.workspace === "advertiser" ? [
      {id:`${entity.id}-fund-1`,number:`Платёж № ${index*10+12}`,date:"02.12.2026",amount:50000,payerName:entity.name,legalEntityId:entity.id,contract:entity.contract,bank:"Банк А",sourceAccount:`4070281000000000000${index+1}`},
      {id:`${entity.id}-fund-2`,number:`Платёж № ${index*10+11}`,date:"01.12.2026",amount:30000,payerName:entity.name,legalEntityId:entity.id,contract:entity.contract,bank:"Банк Б",sourceAccount:`4070281000000000001${index+1}`}
    ] : [];
    if (account.workspace === "advertiser") entity.transactions = entity.fundingSources.map((source) => ({date:source.date,description:`Пополнение · ${source.number}`,amount:source.amount,sourceId:source.id}));
  });
});
function financeDate() { return new Date().toLocaleDateString("ru-RU"); }
function renderFundingBilling(workspace) {
  const entity = currentLegalEntity(workspace);
  accountPage = () => renderFundingBilling(workspace);
  screen.innerHTML = `<div class="organization-page"><div class="page-header"><h1>Платежи и документы</h1><p>${organizationEscape(entity.name)} · ${organizationEscape(entity.contract)}</p></div>
    <section class="panel organization-panel"><div class="organization-heading"><div><h2>Баланс: ${formatNumber(entity.balance)} ₽</h2><p>Расчёты и отчётность по выбранному юрлицу и договору.</p></div>${workspace === "advertiser" ? '<button class="primary-button" id="request-funding-invoice">Пополнить баланс</button>' : ""}</div></section>
    ${workspace === "advertiser" ? `<section class="panel organization-panel"><h2>Зачисленные пополнения</h2>
      ${(entity.fundingSources || []).map((source) => `<article class="funding-source"><div><strong>${organizationEscape(source.number)} · ${source.date} · ${formatNumber(source.amount)} ₽</strong><dl class="finance-details"><dt>Плательщик</dt><dd>${organizationEscape(source.payerName)}</dd><dt>Договор</dt><dd>${organizationEscape(source.contract)}</dd><dt>Банк отправителя</dt><dd>${organizationEscape(source.bank)}</dd><dt>Исходный счёт</dt><dd>${organizationEscape(source.sourceAccount)}</dd></dl></div></article>`).join("") || '<p>Зачисленных пополнений пока нет.</p>'}</section>` : ""}
    <section class="panel organization-panel"><h2>Транзакции</h2>${entity.transactions.length ? `<table class="account-table"><thead><tr><th>Дата</th><th>Операция</th><th>Сумма</th></tr></thead><tbody>${entity.transactions.map((item) => `<tr><td>${organizationEscape(item.date)}</td><td>${organizationEscape(item.description)}</td><td>${formatNumber(item.amount)} ₽</td></tr>`).join("")}</tbody></table>` : '<p>Операций пока нет.</p>'}</section>
    <section class="panel organization-panel"><h2>Документы с Pleiada</h2>${entity.documents.map((item,index) => `<div class="organization-legal-entity">${organizationEscape(item.name)} · ${organizationEscape(item.date)}${item.kind === "funding-invoice" ? ` · Ожидает оплаты <button class="secondary-button" data-view-invoice="${index}">Открыть</button>` : ""}</div>`).join("") || '<p>Документов пока нет.</p>'}</section>${workspace === "advertiser" ? '<p class="organization-hint">Возврат денежных средств осуществляется на основании письменного заявления, только на то же юрлицо и банковский счёт, с которого поступили средства.</p>' : ""}</div>`;
  screen.querySelector('#request-funding-invoice')?.addEventListener('click',()=>fundingInvoiceDialog(entity,workspace));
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
function legalEntityForm(account,workspace) {
  const modal=organizationDialog("Юрлицо и договор",`<label class="organization-field">Название юрлица<input name="name" required></label><label class="organization-field">ИНН<input name="inn"></label><label class="organization-field">Номер договора с Pleiada<input name="contract" required></label><label class="organization-field">Дата договора<input name="contractDate" type="date"></label>`);
  modal.querySelector('form').onsubmit=(event)=>{event.preventDefault();const name=modal.querySelector('[name="name"]').value.trim(),contract=modal.querySelector('[name="contract"]').value.trim();if(!name||!contract)return;account.legalEntities.push({id:`legal-${Date.now()}`,name,inn:modal.querySelector('[name="inn"]').value.trim(),contract,contractDate:modal.querySelector('[name="contractDate"]').value,balance:0,transactions:[],documents:[],fundingSources:[]});modal.remove();renderOrganizations(workspace);};
}
