const chatParties = [
  { id: "media-group", advertiserOrganizationId: "org-advertiser", publisherOrganizationId: "org-publisher", advertiserName: "Media Group", publisherName: "Диваны", advertiser: true, publisher: true, initials: "MG" },
  { id: "content-studio", advertiserOrganizationId: "org-advertiser", publisherOrganizationId: "org-content-studio", advertiserName: "Студия Контент", advertiser: true, publisher: false, initials: "СК" },
  { id: "vector", advertiserOrganizationId: "org-vector", publisherOrganizationId: "org-publisher", publisherName: "Агентство «Вектор»", advertiser: false, publisher: true, initials: "В" }
];

// A sent request enables contact; pressing contact creates one shared conversation.
let chatMessageSequence = 0;
const createdChatParties = new Set();
const chatMessages = {};
const chatViewState = { advertiser: { partyId: null }, publisher: { partyId: null } };
const chatDrafts = {};

function chatEscape(value) {
  return String(value == null ? "" : value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function chatPartyLabel(party, workspace) {
  const organizationId = workspace === "publisher" ? party.advertiserOrganizationId : party.publisherOrganizationId;
  const organization = typeof organizations === "undefined" ? null : organizations.find((item) => item.id === organizationId);
  const name = organization?.name || (workspace === "publisher" ? (party.publisherName || party.advertiserName) : (party.advertiserName || party.publisherName));
  return name;
}

function chatPartyForChannel(channelId) {
  return channelId.startsWith("campaign-2-") || channelId.startsWith("campaign-3-") ? "content-studio" : "media-group";
}

function chatAllTopics() {
  const result = [];
  mockData.campaigns.forEach((campaign) => {
    const management = mockData[campaign.managementKey];
    if (!management) return;
    management.placements.forEach((placement) => result.push({
      id: `placement:${placement.id}`,
      partyId: chatPartyForChannel(placement.channelId),
      label: placement.name,
      channel: placement.channelName,
      campaign: campaign.name,
      status: placement.status || "Без статуса",
      requestSent: Boolean(placement.status),
      amount: `${formatNumber(placement.price)} ₽`,
      advertiserLegalEntityId: campaignLegalEntities[campaign.id],
      publisherLegalEntityId: !placement.authored && placement.channelName === "Канал 2" ? "legal-pub-2" : "legal-pub-1",
      campaignId: campaign.id,
      requestId:placement.requestId, placementId: placement.id
    }));
  });
  if (typeof publisherRequests !== "undefined") {
    publisherRequests.filter(r=>!r.job).forEach((request) => result.push({
      id: `request:${request.id}`,
      partyId: request.id === "request-3" ? "vector" : "media-group",
      label: request.format,
      channel: request.channel,
      campaign: "Рекламная кампания",
      status: request.status,
      requestSent: true,
      amount: `${formatNumber(request.amount)} ₽`,
      date: `${request.publicationDate} · ${request.publicationTime}`,
      advertiserLegalEntityId: "legal-ad-1",
      publisherLegalEntityId: request.id === "request-2" ? "legal-pub-2" : "legal-pub-1",
      requestId: request.id
    }));
  }
  return result;
}

function chatPartyTopics(partyId, workspace) {
  const party = chatParties.find((party) => party.id === partyId);
  if (!party) return [];
  return chatAllTopics().filter((topic) => {
    if (!topic.requestSent) return false;
    if (!party.isConversation) return topic.partyId === partyId;
    if (!workspace) return conversationIdForTopic(topic) === partyId;
    return topic.partyId === party.basePartyId && topicContactPair(topic)[workspace] === party[`${workspace}ContactId`];
  });
}

function chatDraft(workspace, partyId) {
  const party = chatParties.find((party) => party.id === partyId);
  const key = `${workspace}|${party?.basePartyId || partyId}|${party?.[`${workspace}ContactId`] || ""}`;
  if (!chatDrafts[key]) chatDrafts[key] = { text: "", referenceId: null };
  return chatDrafts[key];
}

function chatReference(topic) {
  return `<button type="button" class="chat-reference" data-chat-origin="${chatEscape(topic.id)}">↗ ${chatEscape(topic.channel)} · ${chatEscape(topic.label)}</button>`;
}

function renderChatMessages(workspace, partyId) {
  const items = chatVisibleConversations(workspace, partyId).flatMap((party) => chatMessages[party.id] || []).sort((a,b) => a.sequence - b.sequence);
  if (!items.length) return '<div class="chat-empty-messages">Здесь пока нет сообщений. Начните общение с контрагентом.</div>';
  return items.map((item) => {
    const topic = chatAllTopics().find((topic) => topic.id === item.referenceId);
    return `<div class="chat-message ${item.side === workspace ? "outgoing" : "incoming"}">
      <div class="chat-message-meta"><strong>${chatEscape(item.author)}${item.organizationName ? ` · ${chatEscape(item.organizationName)}` : ""}</strong><span>${chatEscape(item.time)}</span></div>
      ${topic ? chatReference(topic) : ""}<div class="chat-message-text">${chatEscape(item.text)}</div>
      ${item.job&&items.findLast(m=>m.job===item.job)===item?jobCard(item.job,workspace):""}</div>`;
  }).join("");
}

function renderChatConversation(workspace, partyId) {
  const party = chatParties.find((party) => party.id === partyId);
  const draft = chatDraft(workspace, partyId);
  const reference = chatPartyTopics(partyId, workspace).find((topic) => topic.id === draft.referenceId);
  return `<div class="chat-conversation-header"><div><span class="chat-eyebrow">Контрагент</span><h2>${chatEscape(chatPartyLabel(party, workspace))}</h2>${renderOwnContactSelector(party, workspace)}</div></div>
    <details class="chat-shared-placements"><summary>Совместные размещения · ${chatPartyTopics(partyId, workspace).length}</summary>
      ${chatPartyTopics(partyId, workspace).map((topic) => `<div class="chat-shared-placement">${chatReference(topic)}<small>${chatEscape(topic.campaign)} · ${chatEscape(topic.status)} · ${chatEscape(topic.amount)}${topic.date ? ` · ${chatEscape(topic.date)}` : ""}</small><button type="button" class="secondary-button" data-attach-placement="${chatEscape(topic.id)}">В сообщение</button></div>`).join("")}</details>
    <div class="chat-message-list" aria-label="Переписка">${renderChatMessages(workspace, partyId)}</div>
    <form class="chat-compose">
      <div class="chat-compose-body">
        ${reference ? `<div class="chat-compose-reference">${chatReference(reference)}<button type="button" data-remove-reference aria-label="Убрать ссылку на размещение">×</button></div>` : ""}
        <textarea name="message" rows="2" aria-label="Сообщение" placeholder="Написать сообщение…">${chatEscape(draft.text)}</textarea>
      </div><button class="primary-button" type="submit">Отправить</button>
    </form>`;
}

function chatBelongsToCurrentOrganization(party, workspace) {
  const organizationId = workspace === "advertiser" ? party.advertiserOrganizationId : party.publisherOrganizationId;
  if (!party[workspace] || organizationId !== organizationView[workspace]) return false;
  return !party.isConversation || canUseConversationContact(currentAccount(workspace), conversationContact(party, workspace));
}

function renderChatsWorkspace(workspace) {
  accountPage = () => renderChatsWorkspace(workspace);
  const conversations = chatParties.filter((party) => party.isConversation && chatBelongsToCurrentOrganization(party, workspace) && createdChatParties.has(party.id));
  const groups = new Map();
  conversations.forEach((party) => { if (!groups.has(party.basePartyId) || party.id === chatViewState[workspace].partyId) groups.set(party.basePartyId,party); });
  const available = [...groups.values()];
  const state = chatViewState[workspace];
  if (!available.some((party) => party.id === state.partyId)) state.partyId = available[0]?.id || null;
  screen.innerHTML = `<div class="chat-page"><div class="page-header"><h1>Чаты</h1><p>Общая переписка и все совместные размещения с каждым контрагентом.</p></div>
    ${available.length ? `<div class="chat-workspace"><aside class="chat-counterparty-column"><div class="chat-column-heading">Контрагенты <span>${available.length}</span></div>
      ${available.map((party) => `<button class="chat-party-button ${party.id === state.partyId ? "selected" : ""}" type="button" data-chat-party="${party.id}"><span class="chat-party-avatar">${chatEscape(party.initials)}</span><span class="chat-party-summary"><strong>${chatEscape(chatPartyLabel(party, workspace))}</strong><small>Переписка с организацией</small></span></button>`).join("")}
      </aside><section class="chat-conversation-panel">${renderChatConversation(workspace, state.partyId)}</section></div>` : '<div class="panel chat-empty-state"><h2>Чатов пока нет</h2><p>После отправки заявки нажмите «Связаться» в размещении или заявке, чтобы начать общение с контрагентом.</p></div>'}</div>`;
  screen.querySelectorAll("[data-chat-party]").forEach((button) => button.addEventListener("click", () => {
    state.partyId = button.dataset.chatParty;
    renderChatsWorkspace(workspace);
  }));
  if (state.partyId) {
    const draft = chatDraft(workspace, state.partyId);
    const textarea = screen.querySelector("textarea");
    screen.querySelector("#chat-own-contact")?.addEventListener("change", (event) => {
      state.partyId = event.target.value;
      renderChatsWorkspace(workspace);
    });
    textarea.addEventListener("input", () => { draft.text = textarea.value; });
    screen.querySelector(".chat-compose").addEventListener("submit", (event) => {
      event.preventDefault();
      const message = textarea.value.trim();
      if (!message && !draft.referenceId) return;
      const reference = chatAllTopics().find((topic) => topic.id === draft.referenceId);
      const incomingRoutes = chatVisibleConversations(workspace, state.partyId).flatMap((party) => (chatMessages[party.id] || []).filter((item) => item.side !== workspace).map((item) => ({id:party.id,sequence:item.sequence}))).sort((a,b) => b.sequence-a.sequence);
      const targetId = reference ? ensureTopicConversation(reference) : (incomingRoutes[0]?.id || state.partyId);
      if (!createdChatParties.has(targetId)) { createdChatParties.add(targetId); chatMessages[targetId] ??= []; }
      chatMessages[targetId].push({ sequence: ++chatMessageSequence, side: workspace, author: currentAccount(workspace).members.find((member) => member.id === currentAccount(workspace).currentMemberId)?.name || "Сотрудник", organizationName: currentAccount(workspace).name, time: new Date().toLocaleTimeString("ru-RU", {hour:"2-digit", minute:"2-digit"}), text: message, referenceId: draft.referenceId });
      draft.text = "";
      draft.referenceId = null;
      renderChatsWorkspace(workspace);
      screen.querySelector("textarea").focus();
    });
    screen.querySelector("[data-remove-reference]")?.addEventListener("click", () => { draft.referenceId = null; renderChatsWorkspace(workspace); });
    screen.querySelectorAll("[data-attach-placement]").forEach((button) => button.addEventListener("click", () => {
      draft.referenceId = button.dataset.attachPlacement;
      renderChatsWorkspace(workspace);
      screen.querySelector("textarea").focus();
    }));
    screen.querySelectorAll("[data-chat-origin]").forEach((button) => button.addEventListener("click", () => {
      chatNavigateToOrigin(workspace, chatAllTopics().find((topic) => topic.id === button.dataset.chatOrigin));
    }));
    const timeline = screen.querySelector(".chat-message-list");
    timeline.scrollTop = timeline.scrollHeight;
  }
  if (workspace === "advertiser") setActiveNav("chats");
}

function chatNavigateToOrigin(workspace, topic) {
  if (!topic) return;
  if (workspace === "publisher" && topic.requestId) return renderPublisherRequestDetail(topic.requestId);
  if (workspace === "advertiser" && topic.placementId) {
    renderCampaignManagement(topic.campaignId);
    screen.querySelector(`[data-placement-row-id="${topic.placementId}"]`)?.scrollIntoView({block:"center"});
    return;
  }
  // The opposite workspace's sample records have no matching detail screen in this wireframe.
  const modal = document.createElement("div");
  modal.className = "action-modal";
  modal.innerHTML = `<div class="action-modal-backdrop"></div><div class="action-modal-dialog" role="dialog" aria-modal="true" aria-label="Размещение"><button class="action-modal-close" aria-label="Закрыть">×</button><h2>${chatEscape(topic.channel)} · ${chatEscape(topic.label)}</h2><p>${chatEscape(topic.campaign)}</p><p>${chatEscape(topic.status)} · ${chatEscape(topic.amount)}</p>${topic.date ? `<p>${chatEscape(topic.date)}</p>` : ""}</div>`;
  document.body.appendChild(modal);
  modal.querySelector("button").onclick = () => modal.remove();
  modal.querySelector(".action-modal-backdrop").onclick = () => modal.remove();
}

function openChatInSection(workspace, partyId, referenceId = null) {
  if (!chatParties.find((party) => party.id === partyId)?.isConversation) {
    const topic = referenceId ? chatAllTopics().find((item) => item.id === referenceId) : chatPartyTopics(partyId)[0];
    if (topic) beginContactForTopic(workspace, topic);
    return;
  }
  const eligible = chatPartyTopics(partyId);
  if (!eligible.length || !chatParties.some((party) => party.id === partyId && chatBelongsToCurrentOrganization(party, workspace))) return;
  if (referenceId && !eligible.some((topic) => topic.id === referenceId)) return;
  if (!createdChatParties.has(partyId)) {
    createdChatParties.add(partyId);
    chatMessages[partyId] ??= [];
  }
  chatViewState[workspace].partyId = partyId;
  if (referenceId) chatDraft(workspace, partyId).referenceId = referenceId;
  if (workspace === "publisher") renderPublisherScreen("chats");
  else render("chats");
  screen.querySelector("textarea")?.focus();
}

function openMiniChatForPlacement(placementId) {
  const topic = chatAllTopics().find((topic) => topic.placementId === placementId);
  if (topic?.requestSent) openChatInSection("advertiser", topic.partyId, topic.id);
}

function openMiniChatForChannel(channelId) {
  openChatInSection("advertiser", chatPartyForChannel(channelId));
}

function openMiniChatForRequest(requestId) {
  const topic = chatAllTopics().find((topic) => topic.requestId === requestId);
  if (topic) openChatInSection("publisher", topic.partyId, topic.id);
}

function closeChatMini() { document.querySelector("#chat-mini-root")?.remove(); }

function chatVisibleConversations(workspace, partyId) {
  const selected = chatParties.find((party) => party.id === partyId);
  return chatParties.filter((party) => party.isConversation && createdChatParties.has(party.id) && party.basePartyId === selected.basePartyId && party[`${workspace}ContactId`] === selected[`${workspace}ContactId`] && chatBelongsToCurrentOrganization(party,workspace));
}
function renderOwnContactSelector(party, workspace) {
  const choices = chatParties.filter((item) => item.isConversation && item.basePartyId === party.basePartyId && createdChatParties.has(item.id) && chatBelongsToCurrentOrganization(item,workspace));
  const unique = [...new Map(choices.map((item) => [item[`${workspace}ContactId`],item])).values()];
  if (unique.length < 2) return `<p class="chat-contact-caption">${chatEscape(conversationContactCaption(party,workspace))} · видно только вам</p>`;
  return `<label class="chat-contact-caption">Наш контакт <select id="chat-own-contact">${unique.map((item) => `<option value="${item.id}" ${item[`${workspace}ContactId`] === party[`${workspace}ContactId`] ? "selected" : ""}>${chatEscape(conversationContact(item,workspace).name)}</option>`).join("")}</select> · видно только вам</label>`;
}
function ensureTopicConversation(topic) {
  const id = conversationIdForTopic(topic);
  if (!chatParties.some((party) => party.id === id)) {
    const pair = topicContactPair(topic);
    const base = baseChatParty(topic);
    chatParties.push({...base,id,basePartyId:base.id,isConversation:true,advertiserContactId:pair.advertiser,publisherContactId:pair.publisher});
  }
  return id;
}
