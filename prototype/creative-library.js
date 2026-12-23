const campaignCreativeFiles = [
  {
    id: "creative-1",
    name: "vertical_video_01.mp4",
    kind: "Видео",
    dimensions: "430 × 1280",
    duration: "15 сек.",
    format: "MP4",
    size: "8,4 МБ"
  },
  {
    id: "creative-2",
    name: "horizontal_video_01.mp4",
    kind: "Видео",
    dimensions: "1920 × 1080",
    duration: "30 сек.",
    format: "MP4",
    size: "24,7 МБ"
  },
  {
    id: "creative-3",
    name: "square_video_01.mp4",
    kind: "Видео",
    dimensions: "1080 × 1080",
    duration: "12 сек.",
    format: "MP4",
    size: "14,2 МБ"
  },
  {
    id: "creative-4",
    name: "story_video_02.mp4",
    kind: "Видео",
    dimensions: "1080 × 1920",
    duration: "8 сек.",
    format: "MP4",
    size: "10,9 МБ"
  },
  {
    id: "creative-5",
    name: "key_visual_01.jpg",
    kind: "Изображение",
    dimensions: "1440 × 1080",
    duration: null,
    format: "JPG",
    size: "3,1 МБ"
  }
];

const creativeLibraryState = {};
const placementCreativeStates = {};
const creativeUploadContexts = {};
const creativeUploadSelections = {};
let creativeFileSequence = 1;

function creativeUploadEscape(value) { return organizationEscape(value); }
function creativeUploadContext(campaignId) {
  return creativeUploadContexts[campaignId] || {contentType:getCampaignManagement(campaignId).contentType,formats:mockData.campaignCreation.contentTypes[getCampaignManagement(campaignId).contentType].placements};
}
function creativeFiles(campaignId) {
  organizationMediaAssets();
  if (!creativeLibraryState[campaignId]) creativeLibraryState[campaignId] = [];
  return creativeLibraryState[campaignId];
}
function creativeAssignments(campaignId) {
  if (!placementCreativeStates[campaignId]) {
    placementCreativeStates[campaignId] = {};
    const fixtures = [1,0,1,2,0];
    getCampaignManagement(campaignId).placements.forEach((placement,index) => {
      placementCreativeStates[campaignId][placement.id] = {creativeId:creativeFiles(campaignId)[fixtures[index]]?.id,moderation:placement.status === "Модерация" ? "На модерации" : placement.status ? "Промодерирован" : "Не отправлен"};
    });
  }
  return placementCreativeStates[campaignId];
}
function creativeForPlacement(campaignId,placementId) {
  const assignment = creativeAssignments(campaignId)[placementId];
  return {assignment,file:creativeFiles(campaignId).find((file) => file.id === assignment?.creativeId)};
}
function creativeUsage(fileId,campaignId) { return getCampaignManagement(campaignId).placements.filter((placement) => creativeAssignments(campaignId)[placement.id]?.creativeId === fileId); }

function renderCreativeFileCard(file) {
  const campaignId = activeCampaignId, used = creativeUsage(file.id,campaignId), assignments = creativeAssignments(campaignId);
  return `<article class="creative-file-card" data-creative-card="${file.id}">
    <div class="creative-file-preview"><span>${creativeUploadEscape(file.kind)}</span><strong>${creativeUploadEscape(file.dimensions)}</strong></div>
    <div class="creative-file-body"><h3>${creativeUploadEscape(file.name)}</h3><div class="creative-file-meta">
      ${[["Тип",file.kind],["Разрешение",file.dimensions],...(file.duration ? [["Длительность",file.duration]] : []),["Формат файла",file.format],["Размер",file.size]].map(([label,value]) => `<div><span>${label}</span><strong>${creativeUploadEscape(value)}</strong></div>`).join("")}</div>
      ${!used.length ? '<p class="creative-unused-warning" role="status">Не используется в размещениях этой РК. Выберите размещения, чтобы задействовать креатив.</p>' : `<p class="creative-usage-count">Используется в размещениях: ${used.length}</p>`}
      <details class="creative-placement-select" data-creative-select="${file.id}"><summary>Размещения · выбрано ${used.length}</summary><div class="creative-placement-options">
        ${getCampaignManagement(campaignId).placements.filter(p=>!p.authored).map((placement) => {
          const current = creativeForPlacement(campaignId,placement.id), checked = current.file?.id === file.id;
          return `<label class="creative-placement-option"><input type="checkbox" value="${placement.id}" ${checked ? "checked" : ""}><span><strong>${creativeUploadEscape(placement.name)} · ${creativeUploadEscape(placement.channelName)}</strong><small>${creativeUploadEscape(placement.status || "Без статуса")}</small><small>${current.file ? `Сейчас: ${creativeUploadEscape(current.file.name)} · ${creativeUploadEscape(assignments[placement.id].moderation)}` : "Креатив не назначен"}</small></span></label>`;
        }).join("")}
      </div><div class="creative-assignment-actions"><button class="secondary-button" type="button" data-cancel-assignments>Отмена</button><button class="primary-button" type="button" data-apply-assignments>Применить</button></div></details>
    </div></article>`;
}
function renderCampaignCreativeCards() {
  screen.querySelector('.creative-file-list').innerHTML = creativeFiles(activeCampaignId).map(renderCreativeFileCard).join("");
  screen.querySelectorAll('[data-creative-select]').forEach((dropdown) => {
    const fileId = dropdown.dataset.creativeSelect;
    const reset = () => {const used = creativeUsage(fileId,activeCampaignId).map((p) => p.id);dropdown.querySelectorAll('input').forEach((input) => {input.checked = used.includes(input.value);});};
    dropdown.addEventListener('toggle',() => {if (!dropdown.open) reset();});
    dropdown.querySelector('[data-cancel-assignments]').onclick = () => {reset();dropdown.open = false;};
    dropdown.querySelector('[data-apply-assignments]').onclick = () => applyCreativeAssignments(fileId,Array.from(dropdown.querySelectorAll('input:checked')).map((input) => input.value));
  });
}
function applyCreativeAssignments(fileId,selected,{campaignId = activeCampaignId,onApplied} = {}) {
  const assignments = creativeAssignments(campaignId), file = organizationMediaAssets().find((item) => item.id === fileId);
  const placements = getCampaignManagement(campaignId).placements, used = creativeUsage(fileId,campaignId).map((item) => item.id);
  const added = placements.filter((placement) => selected.includes(placement.id) && !used.includes(placement.id));
  const removed = placements.filter((placement) => used.includes(placement.id) && !selected.includes(placement.id));
  const replacements = added.filter((placement) => assignments[placement.id]?.creativeId);
  const commit = () => {
    connectMediaAsset(fileId,campaignId);
    removed.forEach((placement) => {delete assignments[placement.id];});
    added.forEach((placement) => {assignments[placement.id] = {creativeId:fileId,moderation:"На модерации"};});
    if (onApplied) {onApplied();return;}
    renderCampaignCreativeCards();
    const message = screen.querySelector('#creative-assignment-feedback');
    message.textContent = added.length ? `Изменения сохранены. Креатив отправлен на модерацию в размещениях: ${added.map((p) => p.name).join(", ")}.` : removed.length ? "Изменения сохранены. Креатив снят с выбранных размещений." : "Назначения не изменились.";
  };
  if (!replacements.length && !removed.length) return commit();
  const modal = organizationDialog("Подтвердите изменения",`<p>Креатив: <strong>${creativeUploadEscape(file.name)}</strong></p>${replacements.length ? `<p>В следующих размещениях уже назначен другой креатив:</p><ul>${replacements.map((placement) => `<li>${creativeUploadEscape(placement.name)} · ${creativeUploadEscape(placement.channelName)}<br>${creativeUploadEscape(creativeForPlacement(campaignId,placement.id).file.name)} → ${creativeUploadEscape(file.name)}</li>`).join("")}</ul><p>После замены новый креатив отправится на модерацию отдельно в каждом размещении.</p>` : ""}${removed.length ? `<p>Останутся без креатива: ${removed.map((p) => creativeUploadEscape(p.name)).join(", ")}.</p>` : ""}`);
  if (screen.querySelector('.placement-creative-drawer:not([hidden])')) modal.classList.add("creative-drawer-confirm");
  modal.querySelector('[type="submit"]').textContent = replacements.length ? "Заменить и отправить на модерацию" : "Снять с размещений";
  modal.querySelector('form').onsubmit = (event) => {event.preventDefault();modal.remove();commit();};
}

function renderCampaignCreatives() {
  accountPage = renderCampaignCreatives;
  const management = getCampaignManagement(activeCampaignId);
  screen.innerHTML = `<div class="creative-library-page"><button class="back-button" id="creative-library-back">← Управление рекламной кампанией</button><div class="creative-library-header"><h1>Креативы</h1><p>${organizationEscape(management.subtitle)}</p></div>
    ${renderCampaignLegalContext(activeCampaignId)}
    ${management.placements.some(p=>p.authored&&!p.status)?briefPanel(activeCampaignId)+authorBatch(activeCampaignId):""}
    <div class="media-campaign-actions" ${management.placements.length&&management.placements.every(p=>p.authored)?"hidden":""}><p class="creative-upload-note">Материалы, подключенные к этой РК. Назначения и модерация ведутся отдельно по размещениям.</p><button class="secondary-button" id="add-from-media-library">Добавить из медиатеки</button></div>${renderCreativeUploadBlocks(activeCampaignId)}
    <p id="creative-assignment-feedback" class="creative-assignment-feedback" role="status" aria-live="polite"></p><div class="creative-file-list"></div></div>`;
  screen.querySelector('#creative-library-back').onclick = () => renderCampaignManagement(activeCampaignId);
  bindAgencyClientLinks();
  screen.querySelector('#add-from-media-library').onclick = () => openMediaLibraryPicker(activeCampaignId);
  screen.querySelector('#use-campaign-legal')?.addEventListener('click',() => {legalContext.advertiser = campaignLegalEntities[activeCampaignId];updateLegalHeader("advertiser");renderCampaignCreatives();});
  if(management.placements.length&&management.placements.every(p=>p.authored)){
    screen.querySelector(".media-campaign-actions").remove();screen.querySelector(".creative-unified-upload").remove();
    screen.querySelector(".creative-file-list").innerHTML=management.placements.map(p=>jobCard(p.id,"advertiser")).join("");
  }else{bindCreativeUploadBlocks(activeCampaignId);renderCampaignCreativeCards();}setActiveNav("campaigns");
}
function renderCreativeUploadBlocks(campaignId,showQueue = false) {
  const context = creativeUploadContext(campaignId), label = mockData.campaignCreation.contentTypes[context.contentType].label;
  return `<section class="creative-unified-upload"><p class="creative-upload-context"><strong>Формат контента: ${creativeUploadEscape(label)}</strong><br><span>Из настроек РК${context.formats.length ? ` · Форматы размещения: ${context.formats.map(creativeUploadEscape).join(", ")}` : ""}</span></p>
    <div class="creative-drop-zone" data-creative-drop><strong>Перетащите файлы сюда</strong><span>или</span><button type="button" class="secondary-button" data-choose-creative>Выбрать файлы</button><input type="file" multiple hidden data-creative-input aria-label="Загрузить креативы"></div>
    <div class="creative-selected-files" data-creative-files data-show-queue="${showQueue}"></div></section>`;
}
function addCreativeUploadFiles(campaignId,files) {
  if (!creativeUploadSelections[campaignId]) creativeUploadSelections[campaignId] = [];
  Array.from(files).forEach((file) => {
    const creative = createMediaAsset(file,campaignMediaScope(campaignId));
    connectMediaAsset(creative.id,campaignId);creativeUploadSelections[campaignId].push(creative.id);
  });
}
function bindCreativeUploadBlocks(campaignId) {
  const input = screen.querySelector('[data-creative-input]'), drop = screen.querySelector('[data-creative-drop]'), root = screen.querySelector('[data-creative-files]');
  const refresh = () => {
    if (root.dataset.showQueue === "true") {
      root.innerHTML = (creativeUploadSelections[campaignId] || []).map((id) => creativeFiles(campaignId).find((file) => file.id === id)).filter(Boolean).map((file) => `<div class="creative-selected-file"><span>${creativeUploadEscape(file.name)}</span><button type="button" data-remove-creative="${file.id}" aria-label="Убрать из этой РК ${creativeUploadEscape(file.name)}" ${creativeUsage(file.id,campaignId).length ? "disabled" : ""}>×</button></div>`).join("");
      root.querySelectorAll('[data-remove-creative]').forEach((button) => button.onclick = () => {creativeLibraryState[campaignId] = creativeFiles(campaignId).filter((file) => file.id !== button.dataset.removeCreative);creativeUploadSelections[campaignId] = creativeUploadSelections[campaignId].filter((id) => id !== button.dataset.removeCreative);refresh();});
    }
    if (screen.querySelector('.creative-file-list')) renderCampaignCreativeCards();
  };
  const add = (files) => {addCreativeUploadFiles(campaignId,files);refresh();};
  screen.querySelector('[data-choose-creative]').onclick = () => input.click();
  input.onchange = () => {add(input.files);input.value = "";};
  drop.ondragover = (event) => {event.preventDefault();};
  drop.ondrop = (event) => {event.preventDefault();add(event.dataTransfer.files);};refresh();
}

function openPlacementCreativeDrawer(placementId,opener) {
  const campaignId = activeCampaignId, placement = getCampaignManagement(campaignId).placements.find((item) => item.id === placementId);
  const modal = screen.querySelector('#creative-modal'), body = modal.querySelector('.creative-modal-empty');
  const current = creativeForPlacement(campaignId,placementId);
  let selectedId = current.file?.id || "", source = "campaign";
  modal.returnFocus = opener;modal.previousBodyOverflow = document.body.style.overflow;
  body.innerHTML = `<header class="creative-drawer-header"><h2>Креатив размещения</h2><p>${creativeUploadEscape(placement.name)} · ${creativeUploadEscape(placement.channelName)}</p></header>
    <div class="creative-drawer-body"><p class="creative-drawer-context">${creativeUploadEscape(getCampaignManagement(campaignId).subtitle)}<br>Формат контента: ${creativeUploadEscape(mockData.campaignCreation.contentTypes[getCampaignManagement(campaignId).contentType].label)}<br>Рекламодатель: ${creativeUploadEscape(mediaAdvertiserName(campaignMediaScope(campaignId).advertiserId))}</p>
    <p class="creative-drawer-current">${current.file ? `Сейчас: <strong>${creativeUploadEscape(current.file.name)}</strong><br>${current.assignment.moderation}` : "Креатив пока не назначен"}</p>
    <div class="creative-drawer-upload" data-drawer-drop><strong>Загрузить новый креатив</strong><span>Перетащите файл или выберите его на компьютере</span><button class="secondary-button" type="button" id="drawer-upload-button">Выбрать файл</button><input type="file" hidden id="drawer-creative-input" aria-label="Загрузить креатив для размещения"></div>
    <p class="creative-drawer-note">Загруженный файл сохранится в медиатеке и подключится к этой РК. Назначение изменится после применения и подтверждения замены.</p>
    <div class="media-source-tabs"><button type="button" class="secondary-button active" data-drawer-source="campaign">Креативы РК</button><button type="button" class="secondary-button" data-drawer-source="library">Медиатека</button></div><label class="media-scope-switch" id="drawer-media-scope" hidden><input type="checkbox" id="drawer-all-advertisers">Все рекламодатели организации</label><input class="creative-drawer-search" id="drawer-creative-search" type="search" placeholder="Поиск по названию" aria-label="Найти загруженный креатив">
    <p id="drawer-upload-feedback" class="creative-drawer-note" role="status" aria-live="polite"></p><div id="drawer-creative-list" class="creative-drawer-list"></div></div>
    <footer class="creative-drawer-footer"><span id="drawer-selection-name"></span><div><button class="secondary-button" type="button" id="drawer-cancel">Отмена</button><button class="primary-button" type="button" id="drawer-apply">Применить</button></div></footer>`;
  const apply = body.querySelector('#drawer-apply'), search = body.querySelector('#drawer-creative-search'), input = body.querySelector('#drawer-creative-input');
  const updateSelection = () => {
    const file = organizationMediaAssets().find((item) => item.id === selectedId);
    body.querySelector('#drawer-selection-name').textContent = file ? `Выбран: ${file.name}` : "Выберите креатив";
    apply.disabled = !file || selectedId === current.file?.id;
  };
  const renderChoices = () => {
    const scope = campaignMediaScope(campaignId);
    const candidates = source === "campaign" ? creativeFiles(campaignId) : organizationMediaAssets().filter((file) => body.querySelector('#drawer-all-advertisers').checked || file.advertiserIds.includes(scope.advertiserId));
    const files = candidates.filter((file) => file.name.toLowerCase().includes(search.value.trim().toLowerCase()));
    const list = body.querySelector('#drawer-creative-list');
    list.innerHTML = files.map((file) => `<label class="creative-drawer-choice"><input type="radio" name="placement-creative" value="${file.id}" ${file.id === selectedId ? "checked" : ""}><span class="creative-drawer-thumbnail">${creativeUploadEscape(file.kind)}</span><span class="creative-drawer-choice-info"><strong>${creativeUploadEscape(file.name)}</strong><small>${creativeUploadEscape(file.dimensions)} · ${creativeUploadEscape(file.format)} · ${creativeUploadEscape(file.size)}</small><small>${file.id === current.file?.id ? "Сейчас в этом размещении" : `В размещениях этой РК: ${creativeUsage(file.id,campaignId).length}`}</small><small>${creativeUploadEscape(mediaAssetAdvertiserNames(file))}</small></span></label>`).join("") || '<p class="creative-drawer-note">Креативы не найдены. Загрузите файл или измените поиск.</p>';
    list.querySelectorAll('input').forEach((radio) => radio.onchange = () => {selectedId = radio.value;updateSelection();});updateSelection();
  };
  const upload = (files) => {
    const first = Array.from(files)[0];if (!first) return;
    addCreativeUploadFiles(campaignId,[first]);selectedId = creativeFiles(campaignId).at(-1).id;search.value = "";renderChoices();
    body.querySelector('#drawer-upload-feedback').textContent = `Добавлен ${first.name}. Нажмите «Применить», чтобы назначить его размещению.`;
  };
  body.querySelectorAll('[data-drawer-source]').forEach((button) => button.onclick = () => {
    source = button.dataset.drawerSource;body.querySelector('#drawer-media-scope').hidden = source !== "library";
    body.querySelectorAll('[data-drawer-source]').forEach((item) => item.classList.toggle('active',item === button));renderChoices();
  });
  body.querySelector('#drawer-all-advertisers').onchange = renderChoices;
  search.oninput = renderChoices;
  body.querySelector('#drawer-upload-button').onclick = () => input.click();
  input.onchange = () => {upload(input.files);input.value = "";};
  const drop = body.querySelector('[data-drawer-drop]');drop.ondragover = (event) => event.preventDefault();drop.ondrop = (event) => {event.preventDefault();upload(event.dataTransfer.files);};
  body.querySelector('#drawer-cancel').onclick = closeCreativeModal;
  apply.onclick = () => {
    const selected = [...new Set([...creativeUsage(selectedId,campaignId).map((item) => item.id),placementId])];
    applyCreativeAssignments(selectedId,selected,{campaignId,onApplied:() => {closeCreativeModal();renderCampaignManagement(campaignId);screen.querySelector(`.creative-open[data-placement-id="${placementId}"]`).focus();}});
  };
  modal.onkeydown = (event) => {
    if (event.key === "Escape") {event.preventDefault();closeCreativeModal();return;}
    if (event.key !== "Tab") return;
    const focusable = Array.from(modal.querySelectorAll('button:not(:disabled),input:not(:disabled)')).filter((item) => !item.closest('[hidden]'));
    const first = focusable[0],last = focusable.at(-1);
    if (event.shiftKey && document.activeElement === first) {event.preventDefault();last.focus();}
    else if (!event.shiftKey && document.activeElement === last) {event.preventDefault();first.focus();}
  };
  modal.hidden = false;document.body.style.overflow = "hidden";renderChoices();modal.querySelector('button[data-close-creative]').focus();
}
