// Organization media files are reused by reference. Campaign connections and moderation stay separate.
const organizationMediaLibraries = {};
const mediaLibraryFilters = {client:"all",advertiser:"all",kind:"all",search:""};
function campaignMediaScope(campaignId) {
  return {advertiserId:campaignEndAdvertisers[campaignId] || "self",clientId:agencySchemeById(campaignAgencySchemes[campaignId])?.clientId || "self"};
}
function organizationMediaAssets() {
  const account = currentAccount("advertiser");
  if (!organizationMediaLibraries[account.id]) {
    const assets = organizationMediaLibraries[account.id] = [];
    mockData.campaigns.forEach((campaign) => {
      const scope = campaignMediaScope(campaign.id);
      creativeLibraryState[campaign.id] = campaignCreativeFiles.map((file) => {
        const asset = {...file,id:campaign.id === "campaign-1" ? file.id : `${campaign.id}-${file.id}`,name:campaign.id === "campaign-1" ? file.name : `${campaign.id === "campaign-2" ? "dom" : "divany"}_${file.name}`,advertiserIds:[scope.advertiserId],clientIds:[scope.clientId]};
        assets.push(asset);return asset;
      });
    });
    assets.push({...campaignCreativeFiles[1],id:"media-sever-reserve",name:"sever_brand_video.mp4",advertiserIds:["client-1"],clientIds:["agency-client-1"]});
  }
  return organizationMediaLibraries[account.id];
}
function mediaAdvertiserName(id) { return id === "self" ? `${currentAccount("advertiser").name} · Для себя` : agencyAdvertiser(id)?.name || "Рекламодатель не указан"; }
function mediaAssetAdvertiserNames(asset) { return asset.advertiserIds.map(mediaAdvertiserName).join(", "); }
function mediaClientName(id) { return id === "self" ? "Своя организация" : agencyClientById(id)?.name || "Не указан"; }
function connectMediaAsset(fileId,campaignId) {
  const file = organizationMediaAssets().find((item) => item.id === fileId), scope = campaignMediaScope(campaignId);
  if (!file) return;
  if (!creativeFiles(campaignId).some((item) => item.id === fileId)) creativeLibraryState[campaignId].push(file);
  if (!file.advertiserIds.includes(scope.advertiserId)) file.advertiserIds.push(scope.advertiserId);
  if (!file.clientIds.includes(scope.clientId)) file.clientIds.push(scope.clientId);
}
function createMediaAsset(file,scope) {
  const extension = file.name.includes('.') ? file.name.split('.').pop().toUpperCase() : "—";
  const asset = {id:`uploaded-creative-${creativeFileSequence++}`,name:file.name,kind:/^video\//.test(file.type) || /^(MP4|MOV|WEBM)$/.test(extension) ? "Видео" : /^image\//.test(file.type) || /^(JPG|JPEG|PNG|WEBP|GIF)$/.test(extension) ? "Изображение" : "Файл",dimensions:"Не определено",duration:null,format:extension,size:`${formatNumber(file.size)} байт`,advertiserIds:[scope.advertiserId],clientIds:[scope.clientId]};
  organizationMediaAssets().push(asset);return asset;
}
function mediaAssetCampaigns(id) { return mockData.campaigns.filter((campaign) => creativeFiles(campaign.id).some((file) => file.id === id)); }
function mediaAdvertiserOptions(selected = "all",clientId = "all") {
  const account = currentAccount("advertiser"), client = agencyClientById(clientId);
  const entries = [{id:"self",name:mediaAdvertiserName("self")},...account.endAdvertisers].filter((ad) => clientId === "all" || (clientId === "self" ? ad.id === "self" : client?.advertiserIds.includes(ad.id)));
  return `<option value="all">Все рекламодатели</option>${agencyOptions(entries,selected)}`;
}
function renderOrganizationMediaLibrary() {
  accountPage = renderOrganizationMediaLibrary;const account = currentAccount("advertiser");
  screen.innerHTML = `<div class="creative-library-page"><div class="page-header"><h1>Медиатека</h1><p>Файлы организации для повторного использования в разных рекламных кампаниях.</p></div>
    <div class="panel media-library-filters"><label>Клиент<select id="media-client-filter"><option value="all">Все клиенты</option><option value="self" ${mediaLibraryFilters.client === "self" ? "selected" : ""}>Своя организация</option>${agencyOptions(account.agencyClients,mediaLibraryFilters.client)}</select></label><label>Рекламодатель<select id="media-advertiser-filter">${mediaAdvertiserOptions(mediaLibraryFilters.advertiser,mediaLibraryFilters.client)}</select></label><label>Тип файла<select id="media-kind-filter">${["all","Видео","Изображение","Файл"].map((kind) => `<option value="${kind}" ${mediaLibraryFilters.kind === kind ? "selected" : ""}>${kind === "all" ? "Все типы" : kind}</option>`).join("")}</select></label><label>Поиск<input id="media-search" type="search" value="${creativeUploadEscape(mediaLibraryFilters.search)}" placeholder="Название файла"></label></div>
    <section class="creative-unified-upload"><div class="creative-drop-zone" id="media-library-drop"><strong>Загрузить в медиатеку</strong><span id="media-upload-hint"></span><button class="secondary-button" id="media-library-upload">Выбрать файлы</button><input id="media-library-input" type="file" multiple hidden aria-label="Загрузить файлы в медиатеку"></div></section>
    <p class="creative-drawer-note">Подключение файла к РК не назначает его размещениям и не переносит модерацию. Смена платежного юрлица не меняет медиатеку организации.</p><p id="media-library-feedback" role="status" aria-live="polite"></p><div id="organization-media-list" class="creative-file-list"></div></div>`;
  screen.querySelector('#media-client-filter').onchange = (event) => {mediaLibraryFilters.client = event.target.value;mediaLibraryFilters.advertiser = "all";renderOrganizationMediaLibrary();};
  screen.querySelector('#media-advertiser-filter').onchange = (event) => {mediaLibraryFilters.advertiser = event.target.value;renderOrganizationMediaLibrary();};
  screen.querySelector('#media-kind-filter').onchange = (event) => {mediaLibraryFilters.kind = event.target.value;renderMediaLibraryCards();};
  screen.querySelector('#media-search').oninput = (event) => {mediaLibraryFilters.search = event.target.value;renderMediaLibraryCards();};
  const input = screen.querySelector('#media-library-input'), upload = screen.querySelector('#media-library-upload'), adId = mediaLibraryFilters.advertiser;
  upload.disabled = adId === "all";input.disabled = upload.disabled;
  screen.querySelector('#media-upload-hint').textContent = upload.disabled ? "Выберите рекламодателя в фильтре, чтобы сохранить файлы в его разделе." : `Рекламодатель: ${mediaAdvertiserName(adId)}`;
  const add = (files) => {
    if (adId === "all") return;
    const clientId = mediaLibraryFilters.client !== "all" ? mediaLibraryFilters.client : account.agencyClients.find((client) => client.advertiserIds.includes(adId))?.id || "self";
    Array.from(files).forEach((file) => createMediaAsset(file,{advertiserId:adId,clientId}));
    mediaLibraryFilters.kind = "all";mediaLibraryFilters.search = "";renderOrganizationMediaLibrary();screen.querySelector('#media-library-feedback').textContent = "Файлы добавлены в медиатеку. Теперь их можно подключить к РК.";
  };
  upload.onclick = () => input.click();input.onchange = () => add(input.files);
  const drop = screen.querySelector('#media-library-drop');drop.ondragover = (event) => event.preventDefault();drop.ondrop = (event) => {event.preventDefault();add(event.dataTransfer.files);};
  renderMediaLibraryCards();setActiveNav("media-library");
}
function renderMediaLibraryCards() {
  const filters = mediaLibraryFilters;
  const files = organizationMediaAssets().filter((file) => (filters.client === "all" || file.clientIds.includes(filters.client)) && (filters.advertiser === "all" || file.advertiserIds.includes(filters.advertiser)) && (filters.kind === "all" || file.kind === filters.kind) && file.name.toLowerCase().includes(filters.search.toLowerCase().trim()));
  screen.querySelector('#organization-media-list').innerHTML = files.map((file) => {
    const campaigns = mediaAssetCampaigns(file.id), placements = campaigns.reduce((sum,campaign) => sum + creativeUsage(file.id,campaign.id).length,0);
    return `<article class="creative-file-card" data-media-asset="${file.id}"><div class="creative-file-preview"><span>${file.kind}</span><strong>${creativeUploadEscape(file.dimensions)}</strong></div><div class="creative-file-body"><h3>${creativeUploadEscape(file.name)}</h3><p class="creative-drawer-note">${creativeUploadEscape(file.format)} · ${creativeUploadEscape(file.size)}</p><p class="creative-drawer-note">Клиенты: ${creativeUploadEscape(file.clientIds.map(mediaClientName).join(", "))}<br>Рекламодатели: ${creativeUploadEscape(mediaAssetAdvertiserNames(file))}</p>${campaigns.length ? `<p class="media-asset-connections">Подключен к РК: ${campaigns.map((campaign) => `<button class="media-campaign-link" data-media-campaign="${campaign.id}">${creativeUploadEscape(campaign.name)}</button>`).join(" ")}</p>` : '<p class="creative-unused-warning">Не подключен ни к одной РК.</p>'}<p class="creative-drawer-note">Используется в размещениях: ${placements}</p><button class="secondary-button" data-connect-media="${file.id}">Добавить в РК</button></div></article>`;
  }).join("") || '<p class="creative-drawer-note">По выбранным фильтрам файлов нет.</p>';
  screen.querySelectorAll('[data-media-campaign]').forEach((button) => button.onclick = () => {activeCampaignId = button.dataset.mediaCampaign;renderCampaignCreatives();});
  screen.querySelectorAll('[data-connect-media]').forEach((button) => button.onclick = () => connectMediaAssetDialog(button.dataset.connectMedia));
}
function connectMediaAssetDialog(fileId) {
  const file = organizationMediaAssets().find((item) => item.id === fileId);
  const campaigns = mockData.campaigns.filter((campaign) => !creativeFiles(campaign.id).some((item) => item.id === fileId));
  const modal = organizationDialog("Добавить файл в РК",`<p>${creativeUploadEscape(file.name)}</p>${campaigns.length ? `<label class="organization-field">Рекламная кампания<select name="campaign" required><option value="">Выберите РК</option>${campaigns.map((campaign) => `<option value="${campaign.id}">${creativeUploadEscape(campaign.name)} · ${creativeUploadEscape(mediaAdvertiserName(campaignMediaScope(campaign.id).advertiserId))}</option>`).join("")}</select></label><p class="organization-hint">Подключится тот же файл, без повторной загрузки. Назначения и модерация других размещений сохранятся.</p>` : '<p>Файл уже подключен ко всем РК.</p>'}`);
  modal.querySelector('[type="submit"]').textContent = campaigns.length ? "Добавить в РК" : "Закрыть";
  modal.querySelector('form').onsubmit = (event) => {event.preventDefault();if (campaigns.length) {const target = modal.querySelector('[name="campaign"]').value;if (!target) return;connectMediaAsset(fileId,target);}modal.remove();renderOrganizationMediaLibrary();};
}
function openMediaLibraryPicker(campaignId) {
  const scope = campaignMediaScope(campaignId), selected = new Set();
  const modal = organizationDialog("Добавить из медиатеки",`<p>${creativeUploadEscape(getCampaign(campaignId).name)}</p><label class="organization-field">Рекламодатель<select id="picker-advertiser">${mediaAdvertiserOptions(scope.advertiserId)}</select></label><label class="organization-field">Поиск<input id="picker-search" type="search" placeholder="Название файла"></label><p class="organization-hint">Добавьте материалы в РК, затем назначьте их размещениям. Модерация не переносится.</p><p id="picker-count" class="organization-hint"></p><div id="media-picker-list"></div>`);
  modal.classList.add('media-picker-modal');const submit = modal.querySelector('[type="submit"]');submit.textContent = "Добавить в РК";
  const refresh = () => {
    const query = modal.querySelector('#picker-search').value.toLowerCase().trim(), advertiser = modal.querySelector('#picker-advertiser').value;
    const files = organizationMediaAssets().filter((file) => (advertiser === "all" || file.advertiserIds.includes(advertiser)) && file.name.toLowerCase().includes(query));
    modal.querySelector('#media-picker-list').innerHTML = files.map((file) => {const connected = creativeFiles(campaignId).some((item) => item.id === file.id);return `<label class="creative-drawer-choice"><input type="checkbox" value="${file.id}" ${connected || selected.has(file.id) ? "checked" : ""} ${connected ? "disabled" : ""}><span class="creative-drawer-choice-info"><strong>${creativeUploadEscape(file.name)}</strong><small>${creativeUploadEscape(file.kind)} · ${creativeUploadEscape(mediaAssetAdvertiserNames(file))}</small><small>${connected ? "Уже в этой РК" : "Из медиатеки организации"}</small></span></label>`;}).join("") || '<p class="organization-hint">Файлы не найдены.</p>';
    modal.querySelectorAll('#media-picker-list input:not(:disabled)').forEach((input) => input.onchange = () => {input.checked ? selected.add(input.value) : selected.delete(input.value);updateCount();});updateCount();
  };
  const updateCount = () => {submit.disabled = !selected.size;modal.querySelector('#picker-count').textContent = `Выбрано новых файлов: ${selected.size}`;};
  modal.querySelector('#picker-advertiser').onchange = refresh;modal.querySelector('#picker-search').oninput = refresh;
  modal.querySelector('form').onsubmit = (event) => {event.preventDefault();selected.forEach((id) => connectMediaAsset(id,campaignId));modal.remove();renderCampaignCreatives();};refresh();
}
