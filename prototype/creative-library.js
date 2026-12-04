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
  if (!creativeLibraryState[campaignId]) creativeLibraryState[campaignId] = campaignCreativeFiles.map((file) => ({...file}));
  return creativeLibraryState[campaignId];
}
function creativeAssignments(campaignId) {
  if (!placementCreativeStates[campaignId]) {
    placementCreativeStates[campaignId] = {};
    const fixtures = ["creative-2","creative-1","creative-2","creative-3","creative-1"];
    getCampaignManagement(campaignId).placements.forEach((placement,index) => {
      placementCreativeStates[campaignId][placement.id] = {creativeId:fixtures[index],moderation:placement.status === "Модерация" ? "На модерации" : placement.status ? "Промодерирован" : "Не отправлен"};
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
      ${!used.length ? '<p class="creative-unused-warning" role="status">Не используется ни в одном размещении. Выберите размещения, чтобы задействовать креатив.</p>' : `<p class="creative-usage-count">Используется в размещениях: ${used.length}</p>`}
      <details class="creative-placement-select" data-creative-select="${file.id}"><summary>Размещения · выбрано ${used.length}</summary><div class="creative-placement-options">
        ${getCampaignManagement(campaignId).placements.map((placement) => {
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
function applyCreativeAssignments(fileId,selected) {
  const campaignId = activeCampaignId, assignments = creativeAssignments(campaignId), file = creativeFiles(campaignId).find((item) => item.id === fileId);
  const placements = getCampaignManagement(campaignId).placements, used = creativeUsage(fileId,campaignId).map((item) => item.id);
  const added = placements.filter((placement) => selected.includes(placement.id) && !used.includes(placement.id));
  const removed = placements.filter((placement) => used.includes(placement.id) && !selected.includes(placement.id));
  const replacements = added.filter((placement) => assignments[placement.id]?.creativeId);
  const commit = () => {
    removed.forEach((placement) => {delete assignments[placement.id];});
    added.forEach((placement) => {assignments[placement.id] = {creativeId:fileId,moderation:"На модерации"};});
    renderCampaignCreativeCards();
    const message = screen.querySelector('#creative-assignment-feedback');
    message.textContent = added.length ? `Изменения сохранены. Креатив отправлен на модерацию в размещениях: ${added.map((p) => p.name).join(", ")}.` : removed.length ? "Изменения сохранены. Креатив снят с выбранных размещений." : "Назначения не изменились.";
  };
  if (!replacements.length && !removed.length) return commit();
  const modal = organizationDialog("Подтвердите изменения",`<p>Креатив: <strong>${creativeUploadEscape(file.name)}</strong></p>${replacements.length ? `<p>В следующих размещениях уже назначен другой креатив:</p><ul>${replacements.map((placement) => `<li>${creativeUploadEscape(placement.name)} · ${creativeUploadEscape(placement.channelName)}<br>${creativeUploadEscape(creativeForPlacement(campaignId,placement.id).file.name)} → ${creativeUploadEscape(file.name)}</li>`).join("")}</ul><p>После замены новый креатив отправится на модерацию отдельно в каждом размещении.</p>` : ""}${removed.length ? `<p>Останутся без креатива: ${removed.map((p) => creativeUploadEscape(p.name)).join(", ")}.</p>` : ""}`);
  modal.querySelector('[type="submit"]').textContent = replacements.length ? "Заменить и отправить на модерацию" : "Снять с размещений";
  modal.querySelector('form').onsubmit = (event) => {event.preventDefault();modal.remove();commit();};
}

function renderCampaignCreatives() {
  accountPage = renderCampaignCreatives;
  const management = getCampaignManagement(activeCampaignId);
  screen.innerHTML = `<div class="creative-library-page"><button class="back-button" id="creative-library-back">← Управление рекламной кампанией</button><div class="creative-library-header"><h1>Креативы</h1><p>${management.subtitle}</p></div>
    ${renderCampaignLegalContext(activeCampaignId)}
    <p class="creative-upload-note">Добавьте материалы и выберите размещения в карточке каждого креатива.</p>${renderCreativeUploadBlocks(activeCampaignId)}
    <p id="creative-assignment-feedback" class="creative-assignment-feedback" role="status" aria-live="polite"></p><div class="creative-file-list"></div></div>`;
  screen.querySelector('#creative-library-back').onclick = () => renderCampaignManagement(activeCampaignId);
  bindAgencyClientLinks();
  screen.querySelector('#use-campaign-legal')?.addEventListener('click',() => {legalContext.advertiser = campaignLegalEntities[activeCampaignId];updateLegalHeader("advertiser");renderCampaignCreatives();});
  bindCreativeUploadBlocks(activeCampaignId);renderCampaignCreativeCards();setActiveNav("campaigns");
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
    const extension = file.name.includes('.') ? file.name.split('.').pop().toUpperCase() : "—";
    const creative = {id:`uploaded-creative-${creativeFileSequence++}`,name:file.name,kind:/^video\//.test(file.type) || /^(MP4|MOV|WEBM)$/.test(extension) ? "Видео" : /^image\//.test(file.type) || /^(JPG|JPEG|PNG|WEBP|GIF)$/.test(extension) ? "Изображение" : "Файл",dimensions:"Не определено",duration:null,format:extension,size:`${formatNumber(file.size)} байт`};
    creativeFiles(campaignId).push(creative);creativeUploadSelections[campaignId].push(creative.id);
  });
}
function bindCreativeUploadBlocks(campaignId) {
  const input = screen.querySelector('[data-creative-input]'), drop = screen.querySelector('[data-creative-drop]'), root = screen.querySelector('[data-creative-files]');
  const refresh = () => {
    if (root.dataset.showQueue === "true") {
      root.innerHTML = (creativeUploadSelections[campaignId] || []).map((id) => creativeFiles(campaignId).find((file) => file.id === id)).filter(Boolean).map((file) => `<div class="creative-selected-file"><span>${creativeUploadEscape(file.name)}</span><button type="button" data-remove-creative="${file.id}" aria-label="Убрать ${creativeUploadEscape(file.name)}" ${creativeUsage(file.id,campaignId).length ? "disabled" : ""}>×</button></div>`).join("");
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
