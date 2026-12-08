function renderPlacementPublicStats(placement) {
  const platform=placement.platform;
  if (!platform || placement.status !== "Опубликовано") return platform ? `<small class="campaign-stat-platform">${organizationEscape(platform)}</small>` : "";
  const fields=platform==="Telegram"?[["views","Просмотры"],["reactions","Реакции"],["comments","Комментарии"],["forwards","Пересылки"]]:["YouTube","YouTube Shorts"].includes(platform)?[["views","Просмотры видео"],["reactions","Лайки"],["comments","Комментарии"]]:[];
  if (!placement.publicStats || !fields.length) return `<small class="campaign-stat-platform">${organizationEscape(platform)} · Статистика недоступна</small>`;
  return `<div class="campaign-placement-stats" aria-label="Публичная статистика ${organizationEscape(platform)}"><small class="campaign-stat-platform">${organizationEscape(platform)} · публичные счётчики${platform.startsWith("YouTube")?" всего видео":""} · пример</small><div class="campaign-stat-values">${fields.map(([key,label])=>`<div><span>${label}</span><strong>${placement.publicStats[key]==null?"—":formatNumber(placement.publicStats[key])}</strong></div>`).join("")}</div></div>`;
}
function campaignMapStatus(status) {
  return {"Опубликовано":"published","Ждет публикации":"waiting","Согласование":"negotiation","Модерация":"moderation","Отменено":"cancelled"}[status]||"draft";
}
function renderCampaignOutdoorMap(placements) {
  const points=placements.filter(p=>Array.isArray(p.mapPosition));
  const statuses=["Опубликовано","Ждет публикации","Согласование","Модерация","Отменено","Без статуса"];
  return `<section class="panel campaign-outdoor-map-panel"><div class="campaign-map-header"><h2>Карта размещений</h2><small>${points.length} из ${placements.length} · схема для макета</small></div>
    ${points.length?`<div class="campaign-map-canvas"><svg viewBox="0 0 760 300" preserveAspectRatio="none" aria-hidden="true"><rect width="760" height="300" fill="#eef1ef"/><path d="M-20 142 Q90 50 198 127 T406 105 T780 32" stroke="#bfd3e2" stroke-width="42" fill="none"/><path d="M200 -20 Q150 45 235 123 T300 320" stroke="#bfd3e2" stroke-width="19" fill="none"/>${Array.from({length:17},(_,i)=>`<path d="M${i*57-180} -10 L${i*57+60} 310" stroke="#fff" stroke-width="5"/><path d="M-10 ${i*27-70} L770 ${i*27-125}" stroke="#fff" stroke-width="4"/>`).join("")}<g fill="#7e8d90" font-size="12"><text x="390" y="52">Петроградский</text><text x="88" y="170">Василеостровский</text><text x="510" y="125">Центральный</text><text x="435" y="260">Московский</text></g></svg>${points.map(p=>`<button type="button" class="campaign-map-pin map-${campaignMapStatus(p.status)}" data-map-placement="${organizationEscape(p.id)}" style="left:${p.mapPosition[0]}%;top:${p.mapPosition[1]}%" title="${organizationEscape(p.name)} · ${organizationEscape(p.status||"Без статуса")}" aria-label="${organizationEscape(p.name)} · ${organizationEscape(p.status||"Без статуса")}"></button>`).join("")}</div>`:`<p class="campaign-stat-platform">Нет размещений с координатами.</p>`}
    <div class="campaign-map-legend">${statuses.filter(s=>points.some(p=>(p.status||"Без статуса")===s)).map(s=>`<span><i class="map-${campaignMapStatus(s)}"></i>${s} · ${points.filter(p=>(p.status||"Без статуса")===s).length}</span>`).join("")}</div><div class="campaign-map-selection" aria-live="polite" hidden></div></section>`;
}
function bindCampaignOutdoorMap() {
  const panel=screen.querySelector(".campaign-outdoor-map-panel");
  if(!panel)return;
  const placements=getCampaignManagement(activeCampaignId).placements;
  panel.querySelectorAll("[data-map-placement]").forEach(pin=>pin.addEventListener("click",()=>{
    const placement=placements.find(p=>p.id===pin.dataset.mapPlacement);
    if(!placement)return;
    panel.querySelectorAll("[data-map-placement]").forEach(p=>p.classList.toggle("selected",p===pin));
    screen.querySelectorAll("[data-placement-row-id]").forEach(row=>row.classList.toggle("campaign-map-row-active",row.dataset.placementRowId===placement.id));
    const selected=panel.querySelector(".campaign-map-selection");
    selected.hidden=false;
    selected.innerHTML=`<div><strong>${organizationEscape(placement.name)}</strong><small>${formatNumber(placement.price)} ₽ · ${organizationEscape(placement.status||"Без статуса")}</small></div><button type="button" class="secondary-button">К размещению</button>`;
    selected.querySelector("button").onclick=()=>screen.querySelector('[data-placement-row-id="'+placement.id+'"]')?.scrollIntoView({block:"center",behavior:"smooth"});
  }));
}
