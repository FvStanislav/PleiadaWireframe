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

function renderCreativeFileCard(file) {
  return `
    <article class="creative-file-card">
      <div class="creative-file-preview">
        <span>${file.kind}</span>
        <strong>${file.dimensions}</strong>
      </div>
      <div class="creative-file-body">
        <h3>${file.name}</h3>
        <div class="creative-file-meta">
          <div><span>Тип</span><strong>${file.kind}</strong></div>
          <div><span>Разрешение</span><strong>${file.dimensions}</strong></div>
          ${file.duration ? `<div><span>Длительность</span><strong>${file.duration}</strong></div>` : ""}
          <div><span>Формат</span><strong>${file.format}</strong></div>
          <div><span>Размер</span><strong>${file.size}</strong></div>
        </div>
      </div>
    </article>
  `;
}

function renderCampaignCreatives() {
  accountPage = () => renderCampaignCreatives();
  const management = getCampaignManagement(activeCampaignId);

  screen.innerHTML = `
    <div class="creative-library-page">
      <button class="back-button" id="creative-library-back">← Управление рекламной кампанией</button>

      <div class="creative-library-header">
        <h1>Креативы</h1>
        <p>${management.subtitle}</p>
      </div>

      ${renderCampaignLegalContext(activeCampaignId)}
      <p class="creative-upload-note">Креативы можно добавить сейчас или позже — отдельно для каждого формата размещения.</p>
      ${renderCreativeUploadBlocks(activeCampaignId)}

      <div class="creative-file-list">
        ${campaignCreativeFiles.map(renderCreativeFileCard).join("")}
      </div>
    </div>
  `;

  document.querySelector("#creative-library-back").addEventListener("click", () => renderCampaignManagement(activeCampaignId));
  const legalButton = document.querySelector("#use-campaign-legal");
  if (legalButton) legalButton.onclick = () => { legalContext.advertiser = campaignLegalEntities[activeCampaignId]; updateLegalHeader("advertiser"); renderCampaignCreatives(); };
  bindCreativeUploadBlocks(activeCampaignId);
  setActiveNav("campaigns");
}

const creativeUploadSelections = {};
const creativeUploadFormatSelections = {};

function creativeUploadEscape(value) {
  return String(value).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
}

function creativeUploadFormats(campaignId) {
  if (campaignId) return creativeUploadFormatSelections[campaignId] || mockData.campaignCreation.contentTypes[getCampaignManagement(campaignId).contentType]?.placements || [];
  if (campaignDraft.placements.length) return campaignDraft.placements;
  const contentType = campaignDraft.contentType || getCampaignManagement().contentType;
  return mockData.campaignCreation.contentTypes[contentType]?.placements || [];
}

function renderCreativeUploadBlocks(campaignId) {
  const formats = creativeUploadFormats(campaignId);
  return `<div class="creative-format-uploads">${formats.map((format, index) => `
    <section class="creative-format-upload">
      <h3>${creativeUploadEscape(format)}</h3>
      <div class="creative-drop-zone" data-creative-drop="${index}">
        <strong>Перетащите файлы сюда</strong><span>или</span>
        <button type="button" class="secondary-button" data-choose-creative="${index}">Выбрать файлы</button>
        <input type="file" multiple hidden data-creative-input="${index}" aria-label="Файлы для ${creativeUploadEscape(format)}">
      </div>
      <div class="creative-selected-files" data-creative-files="${index}"></div>
    </section>`).join("")}</div>`;
}

function bindCreativeUploadBlocks(campaignId) {
  const formats = creativeUploadFormats(campaignId);
  if (!creativeUploadSelections[campaignId]) creativeUploadSelections[campaignId] = {};
  const selections = creativeUploadSelections[campaignId];
  const renderFiles = (index) => {
    const root = screen.querySelector(`[data-creative-files="${index}"]`);
    root.innerHTML = (selections[formats[index]] || []).map((file, fileIndex) => `
      <div class="creative-selected-file"><span>${creativeUploadEscape(file.name)}</span>
        <button type="button" data-remove-creative="${fileIndex}" aria-label="Убрать ${creativeUploadEscape(file.name)}">×</button></div>`).join("");
    root.querySelectorAll("[data-remove-creative]").forEach((button) => button.addEventListener("click", () => {
      selections[formats[index]].splice(Number(button.dataset.removeCreative), 1);
      renderFiles(index);
    }));
  };
  formats.forEach((format, index) => {
    const input = screen.querySelector(`[data-creative-input="${index}"]`);
    const drop = screen.querySelector(`[data-creative-drop="${index}"]`);
    const addFiles = (files) => {
      selections[format] = [...(selections[format] || []), ...Array.from(files).map((file) => ({ name: file.name, size: file.size }))];
      renderFiles(index);
    };
    screen.querySelector(`[data-choose-creative="${index}"]`).addEventListener("click", () => input.click());
    input.addEventListener("change", () => { addFiles(input.files); input.value = ""; });
    drop.addEventListener("dragover", (event) => event.preventDefault());
    drop.addEventListener("drop", (event) => { event.preventDefault(); addFiles(event.dataTransfer.files); });
    renderFiles(index);
  });
}
