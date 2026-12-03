const organizationPermissionLabels = {
  campaigns: "Управление РК", reports: "Отчёты", money: "Деньги", documents: "Документы", chatHistory: "История чата"
};
const organizations = [
  { id: "org-advertiser", name: "Диваны", workspace: "advertiser", campaignIds: ["campaign-1", "campaign-2", "campaign-3"], legalEntities: ["ООО «Диваны»", "ИП Иванов"], members: [
    { id: "member-1", name: "Алексей", email: "alexey@example.com", permissions: { campaigns: true, reports: true, money: true, documents: true, chatHistory: true }, campaignIds: ["campaign-1", "campaign-2", "campaign-3"] },
    { id: "member-2", name: "Елена", email: "elena@example.com", permissions: { campaigns: true, reports: true, money: false, documents: false, chatHistory: false }, campaignIds: ["campaign-1"] }
  ] },
  { id: "org-publisher", name: "Media Group", workspace: "publisher", campaignIds: ["campaign-1", "campaign-3"], legalEntities: ["ООО «Медиа Групп»"], members: [
    { id: "member-3", name: "Мария", email: "maria@example.com", permissions: { campaigns: true, reports: true, money: true, documents: true, chatHistory: true }, campaignIds: ["campaign-1", "campaign-3"] }
  ] }
];
const organizationView = { advertiser: "org-advertiser", publisher: "org-publisher" };
let organizationMemberSequence = 4;

function organizationEscape(value) { return String(value).replace(/[&<>"']/g, (c) => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]); }

function renderOrganizations(workspace = "advertiser") {
  const available = organizations.filter((organization) => organization.workspace === workspace);
  const organization = available.find((organization) => organization.id === organizationView[workspace]) || available[0];
  organizationView[workspace] = organization.id;
  screen.innerHTML = `<div class="organization-page">
    <div class="page-header-row"><div class="page-header"><h1>Профиль и организации</h1><p>Команда, доступы и юридические лица организации.</p></div><button class="secondary-button" id="create-organization">Создать организацию</button></div>
    <label class="organization-selector">Организация<select id="organization-select">${available.map((item) => `<option value="${item.id}" ${item.id === organization.id ? "selected" : ""}>${organizationEscape(item.name)}</option>`).join("")}</select></label>
    <section class="panel organization-panel"><div class="organization-heading"><div><h2>${organizationEscape(organization.name)}</h2><p>Организация объединяет сотрудников и юрлица. Общение с контрагентами ведётся от имени организации.</p></div><button class="primary-button" id="add-organization-member">Создать аккаунт</button></div>
      <h3>Пользователи и доступы</h3><div class="organization-members">${organization.members.length ? organization.members.map((member) => `<article class="organization-member"><div><strong>${organizationEscape(member.name)}</strong><small>${organizationEscape(member.email)}</small><p>${Object.entries(organizationPermissionLabels).filter(([key]) => member.permissions[key]).map(([,label]) => label).join(" · ") || "Права не выданы"}</p><small>Доступно РК: ${member.campaignIds.length}</small></div><button class="secondary-button" data-edit-member="${member.id}">Настроить доступ</button></article>`).join("") : '<p>Пользователей пока нет.</p>'}</div>
    </section>
    <section class="panel organization-panel"><div class="organization-heading"><h2>Юридические лица</h2><button class="secondary-button" id="add-legal-entity">Добавить юрлицо</button></div><p>Несколько юрлиц могут входить в одну организацию и использовать общий чат с контрагентом.</p><div>${organization.legalEntities.map((name) => `<div class="organization-legal-entity">${organizationEscape(name)}</div>`).join("") || '<p>Юрлица пока не добавлены.</p>'}</div></section>
  </div>`;
  screen.querySelector("#organization-select").addEventListener("change", (event) => { organizationView[workspace] = event.target.value; renderOrganizations(workspace); });
  screen.querySelector("#create-organization").onclick = () => organizationNameDialog("Новая организация", (name) => {
    const item = { id: `org-${Date.now()}`, name, workspace, campaignIds: [], legalEntities: [], members: [] };
    organizations.push(item); organizationView[workspace] = item.id; renderOrganizations(workspace);
  });
  screen.querySelector("#add-legal-entity").onclick = () => organizationNameDialog("Добавить юридическое лицо", (name) => { organization.legalEntities.push(name); renderOrganizations(workspace); });
  screen.querySelector("#add-organization-member").onclick = () => organizationMemberDialog(organization, null, workspace);
  screen.querySelectorAll("[data-edit-member]").forEach((button) => { button.onclick = () => organizationMemberDialog(organization, organization.members.find((member) => member.id === button.dataset.editMember), workspace); });
  if (workspace === "advertiser") setActiveNav("profile");
}

function organizationDialog(title, body) {
  const modal = document.createElement("div");
  modal.className = "action-modal organization-modal";
  modal.innerHTML = `<div class="action-modal-backdrop" data-close-organization></div><form class="action-modal-dialog" role="dialog" aria-modal="true" aria-label="${title}"><button type="button" class="action-modal-close" aria-label="Закрыть" data-close-organization>×</button><h2>${title}</h2>${body}<div class="organization-dialog-actions"><button class="secondary-button" type="button" data-close-organization>Отмена</button><button class="primary-button" type="submit">Сохранить</button></div></form>`;
  document.body.appendChild(modal);
  modal.querySelectorAll("[data-close-organization]").forEach((button) => { button.onclick = () => modal.remove(); });
  return modal;
}

function organizationNameDialog(title, save) {
  const modal = organizationDialog(title, '<label class="organization-field">Название<input name="name" required></label>');
  modal.querySelector("form").onsubmit = (event) => { event.preventDefault(); const name = modal.querySelector("input").value.trim(); if (!name) return; save(name); modal.remove(); };
  modal.querySelector("input").focus();
}

function organizationMemberDialog(organization, member, workspace) {
  const current = member || { name: "", email: "", permissions: {}, campaignIds: [] };
  const modal = organizationDialog(member ? "Доступы сотрудника" : "Создать пользовательский аккаунт", `
    <label class="organization-field">Имя<input name="name" required value="${organizationEscape(current.name)}"></label>
    <label class="organization-field">Email<input name="email" type="email" required value="${organizationEscape(current.email)}"></label>
    <fieldset><legend>Общие права в кабинете организации</legend>${Object.entries(organizationPermissionLabels).filter(([key]) => key !== "chatHistory").map(([key,label]) => `<label class="checkbox-row"><input type="checkbox" name="permission" value="${key}" ${current.permissions[key] ? "checked" : ""}>${label}</label>`).join("")}</fieldset>
    <fieldset><legend>Доступные рекламные кампании</legend><p class="organization-hint">Включайте и отключайте доступ к каждой РК отдельно.</p>${mockData.campaigns.filter((campaign) => organization.campaignIds.includes(campaign.id)).map((campaign) => `<label class="checkbox-row"><input type="checkbox" name="campaign" value="${campaign.id}" ${current.campaignIds.includes(campaign.id) ? "checked" : ""}>${organizationEscape(campaign.name)}</label>`).join("")}</fieldset>
    <fieldset><legend>Чат организации</legend><label class="checkbox-row"><input type="checkbox" name="permission" value="chatHistory" ${current.permissions.chatHistory ? "checked" : ""}>Доступ к истории чата</label></fieldset>`);
  modal.querySelector("form").onsubmit = (event) => {
    event.preventDefault();
    const name = modal.querySelector('[name="name"]').value.trim();
    if (!name) return;
    const permissions = Object.fromEntries(Object.keys(organizationPermissionLabels).map((key) => [key, Boolean(modal.querySelector(`[name="permission"][value="${key}"]:checked`))]));
    const values = { name, email: modal.querySelector('[name="email"]').value.trim(), permissions, campaignIds: Array.from(modal.querySelectorAll('[name="campaign"]:checked')).map((input) => input.value) };
    if (member) Object.assign(member, values); else organization.members.push({ id: `member-${organizationMemberSequence++}`, ...values });
    modal.remove(); renderOrganizations(workspace);
  };
}
