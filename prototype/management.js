let activeCampaignId = "campaign-1";

function managementStatusClass(status) {
  if (status === "Черновик") return "status-draft";
  if (status === "Модерация") return "status-moderation";
  if (status === "Согласование") return "status-negotiation";
  if (status === "В работе") return "status-working";
  if (status === "Ждет публикации") return "status-planned";
  if (status === "Опубликовано" || status === "Завершен" || status === "Завершена") return "status-complete";
  if (status === "Отменено" || status === "Отменен") return "status-cancelled";
  return "status-neutral";
}

function getCampaign(campaignId = activeCampaignId) {
  return mockData.campaigns.find((item) => item.id === campaignId) || mockData.campaigns[0];
}

function getCampaignManagement(campaignId = activeCampaignId) {
  const campaign = getCampaign(campaignId);
  return campaign && mockData[campaign.managementKey] ? mockData[campaign.managementKey] : mockData.campaignManagement;
}

function renderManagementPlacement(placement) {
  const creative = creativeForPlacement(activeCampaignId,placement.id);
  const moderationPassed = creative.assignment?.moderation === "Промодерирован";

  return `
    <div class="management-placement-row" data-placement-row-id="${placement.id}">
      <div class="management-placement-main">
        <strong>${placement.name}</strong>
        <span class="management-placement-channel">${placement.channelName}</span>
        <small class="placement-contact-summary">${placementContactSummary(placement.id)}</small>
        ${placement.authored?(jobCard(placement.id,"advertiser")||"<small>Нужен бриф</small>"):`<small class="placement-creative-summary">${creative.file ? `${creativeUploadEscape(creative.file.name)} · ${creative.assignment.moderation}` : "Креатив не назначен"}</small>`}
        ${rowPlan(placement)}
        <div class="management-placement-meta">
          <span>Стоимость: ${formatNumber(placement.price)} ₽</span>
          ${placement.status ? `<span class="management-status ${managementStatusClass(placement.status)}">${placement.status}</span>` : ""}
        </div>
        ${renderPlacementPublicStats(placement)}
      </div>
      <div class="management-placement-actions">
        ${moderationPassed ? `<span class="moderation-ok" tabindex="0" data-tooltip="Креатив промодерирован" aria-label="Креатив промодерирован">✓</span>` : ""}
        <button class="secondary-button placement-chat-action" type="button" data-placement-id="${placement.id}" ${placement.status ? "" : "disabled"}>Связаться</button>
        ${placement.authored?(placement.status?"":`<button class="secondary-button" onclick="sendAuthor('${activeCampaignId}','${placement.id}')">Отправить заявку</button>`):`<button class="secondary-button creative-open" type="button" data-placement-id="${placement.id}">Креатив</button>`}
        <button class="danger-button cancel-action" type="button" data-cancel-target="${placement.name}">Отменить</button>
      </div>
    </div>
  `;
}

function openCreativeModal(event) {
  openPlacementCreativeDrawer(event.currentTarget.dataset.placementId,event.currentTarget);
}

function closeCreativeModal() {
  const modal = document.querySelector("#creative-modal");
  if (!modal) return;
  modal.hidden = true;
  modal.onkeydown = null;
  document.body.style.overflow = modal.previousBodyOverflow || "";
  if (modal.returnFocus?.isConnected) modal.returnFocus.focus();
}

function openCancelModal(target) {
  const modal = document.querySelector("#cancel-modal");
  const label = document.querySelector("#cancel-modal-target");
  if (label) label.textContent = target;
  if (modal) modal.hidden = false;
}

function closeCancelModal() {
  const modal = document.querySelector("#cancel-modal");
  if (modal) modal.hidden = true;
}

function renderCampaignManagement(campaignId = activeCampaignId) {
  activeCampaignId = campaignId || "campaign-1";
  accountPage = () => renderCampaignManagement(campaignId);
  const campaign = getCampaign(activeCampaignId);
  const management = getCampaignManagement(activeCampaignId);

  screen.innerHTML = `
    <div class="management-page">
      <button class="back-button" id="management-back">← Рекламные кампании</button>

      <div class="management-page-header-row">
        <div class="management-page-header">
          <div class="management-title-row">
            <h1>${management.title}</h1>
            <span class="management-status ${managementStatusClass(campaign.status)}">${campaign.status}</span>
          </div>
          <p>${organizationEscape(management.subtitle)} · ${management.platform}</p>
        </div>
        <div class="management-header-actions">
          <button class="secondary-button" id="open-creatives">Креативы</button>
          <button class="primary-button" id="add-placements">Добавить размещения</button>
        </div>
      </div>

      ${renderCampaignLegalContext(activeCampaignId)}
      ${summaryPlan(management)}${authorBatch(activeCampaignId)}
      ${management.contentType === "outdoor" ? renderCampaignOutdoorMap(management.placements) : ""}
      <div class="management-flat-placement-list">
        ${management.placements.map(renderManagementPlacement).join("")}
      </div>
    </div>

    <div class="creative-modal placement-creative-drawer" id="creative-modal" hidden>
      <div class="creative-modal-backdrop" data-close-creative></div>
      <div class="creative-modal-dialog" role="dialog" aria-modal="true" aria-label="Креатив размещения">
        <button class="creative-modal-close" type="button" aria-label="Закрыть" data-close-creative>×</button>
        <div class="creative-modal-empty"></div>
      </div>
    </div>

    <div class="action-modal" id="cancel-modal" hidden>
      <div class="action-modal-backdrop" data-close-cancel></div>
      <div class="action-modal-dialog" role="dialog" aria-modal="true" aria-label="Отмена">
        <button class="action-modal-close" type="button" aria-label="Закрыть" data-close-cancel>×</button>
        <h2>Отмена</h2>
        <p id="cancel-modal-target"></p>
      </div>
    </div>

  `;

  bindCampaignOutdoorMap();
  bindAgencyClientLinks();
  const legalButton = document.querySelector("#use-campaign-legal");
  if (legalButton) legalButton.onclick = () => { legalContext.advertiser = campaignLegalEntities[activeCampaignId]; updateLegalHeader("advertiser"); renderCampaignManagement(activeCampaignId); };
  document.querySelector("#management-back").addEventListener("click", () => render("campaigns"));
  document.querySelector("#add-placements").addEventListener("click", () => {
    legalContext.advertiser = campaignLegalEntities[activeCampaignId];
    campaignDraft.legalEntityId = campaignLegalEntities[activeCampaignId];
    updateLegalHeader("advertiser");
    addingPlacements = true;
    resetPlan(); campaignDraft.media=structuredClone(initialDraft.media);
    campaignDraft.media.platforms = management.contentType==="outdoor"?[]:[management.platform];
    campaignDraft.cpm=management.cpm||"";
    campaignDraft.placements=management.formats||[];
    campaignDraft.contentType = management.contentType;
    campaignDraft.budget = String(management.budget);
    render("campaign-create-step2");
  });
  document.querySelector("#open-creatives").addEventListener("click", renderCampaignCreatives);

  document.querySelectorAll(".placement-chat-action").forEach((button) => {
    button.addEventListener("click", () => openMiniChatForPlacement(button.dataset.placementId));
  });

  document.querySelectorAll(".creative-open").forEach((button) => {
    button.addEventListener("click", openCreativeModal);
  });

  document.querySelectorAll("[data-close-creative]").forEach((element) => {
    element.addEventListener("click", closeCreativeModal);
  });

  document.querySelectorAll(".cancel-action").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      openCancelModal(button.dataset.cancelTarget);
    });
  });

  document.querySelectorAll("[data-close-cancel]").forEach((element) => {
    element.addEventListener("click", closeCancelModal);
  });

  setActiveNav("campaigns");
}

renderCampaignCreateStep5 = renderCampaignManagement;
