const authorFormat="Авторская интеграция";
function resetPlan(){
  for(const id in placementSelectionState) delete placementSelectionState[id];
  suggestedSearch=""; suggestedSort="relevance"; autoPickMessage="";
}
function planOffers(rows){
  const type=campaignDraft.contentType;
  if(type==="outdoor")return rows;
  const platform=campaignDraft.media.platforms[0];
  const formats=campaignDraft.placements.length?campaignDraft.placements:mockData.campaignCreation.contentTypes[type].placements;
  const source=rows.filter(p=>selectionPlatform(p)===platform);
  const samples=[...source,...rows.filter(p=>!source.includes(p))];
  return samples.flatMap((p,i)=>formats.map((format,j)=>{
    const authored=format===authorFormat;
    const duration=authored?(i%2?60:30):null;
    const unknown=platform==="Max"||i===2;
    return {...p,id:[platform,p.id,format].join("-"),platforms:{[type]:platform},format,authored,duration,
      offer:format+(duration?" · "+duration+" сек. · производство включено":""),
      topics:[...p.topics,["Технологии","Бизнес","Спорт"][i%3]],
      language:i===4?"Английский":"Русский",region:["Москва","Пермь","Россия"][i%3],
      gender:unknown?null:p.gender,reach:unknown?null:p.reach,
      price:p.price+(authored?duration*300:mockData.campaignCreation.contentTypes[type].placements.indexOf(format)*1500),
      forecast:[26000,39000,21000,65000,14000][i],period:type==="posts"?"48 ч":"30 дней"};
  }));
}
function rate(price,views){return views?formatNumber(Math.round(price*1000/views))+" ₽":"—"}
function costPerThousand(p){return p.price*1000/p.forecast}
function comparePlan(a,b){return costPerThousand(a)-costPerThousand(b)||b.relevance-a.relevance}
function offerLine(p){
  return p.offer?`<p class="offer-line">${p.offer}<br>${p.language} · ${p.region}</p><strong>Прогноз за ${p.period} · ${formatNumber(p.forecast)} просмотров · CPM ${rate(p.price,p.forecast)}</strong>`:"";
}
function planTotals(items,total){
  if(campaignDraft.contentType==="outdoor") return "";
  const count=items.reduce((sum,p)=>sum+p.forecast,0);
  return `<div class="plan-box">Прогноз · ${formatNumber(count)} просмотров<br>CPM · ${rate(total,count)} ${campaignDraft.cpm?" / до "+campaignDraft.cpm+" ₽":""}</div>
    <button type="button" class="secondary-button" id="rebuild">Пересобрать план</button>`;
}
function bindPlanning(root){
  root.querySelector("#rebuild")?.addEventListener("click",()=>{
    for(const id in placementSelectionState) if(placementSelectionState[id]==="auto") delete placementSelectionState[id];
    renderSelectionCart();
    document.querySelector("#auto-pick-placements").click();
    refreshPlacementSelection();
  });
  root.querySelectorAll("[data-swap]").forEach(b=>b.onclick=()=>{
    const old=b.dataset.swap,selected=cartPlacements();
    const available=selectionBudget()-selected.reduce((s,p)=>s+(p.id===old?0:p.price),0);
    const options=selectionInventory().filter(p=>!placementSelectionState[p.id]&&p.price<=available&&matchesSelectionFilters(p)).sort(comparePlan);
    if(!options.length){autoPickMessage="Нет подходящей замены в пределах бюджета.";return renderSelectionCart()}
    const d=organizationDialog("Заменить размещение",`<label class="organization-field">Доступные варианты<select>${options.map(p=>`<option value="${p.id}">${p.name} · ${p.offer||""} · ${formatNumber(p.price)} ₽</option>`).join("")}</select></label>`);
    d.querySelector("form").onsubmit=e=>{e.preventDefault();delete placementSelectionState[old];placementSelectionState[d.querySelector("select").value]=true;d.remove();autoPickMessage="Размещение заменено";refreshPlacementSelection()};
  });
}
function summaryPlan(m){
  if(m.contentType==="outdoor")return "";
  const rows=m.placements.filter(p=>p.status!=="Отменено");
  const live=rows.filter(p=>p.status==="Опубликовано");
  const sum=(list,field)=>list.reduce((s,p)=>s+p[field],0);
  const known=live.filter(p=>p.publicStats?.views!=null);
  const actual=known.reduce((s,p)=>s+p.publicStats.views,0);
  const planned=sum(rows,"price"),views=sum(rows,"forecast");
  const metrics=[["Бюджет",formatNumber(m.budget)+" ₽"],["В плане",formatNumber(planned)+" ₽"],["Согласовано",formatNumber(sum(rows.filter(p=>p.agreed||["Ждет публикации","Опубликовано"].includes(p.status)),"price"))+" ₽"],["Опубликовано на",formatNumber(sum(live,"price"))+" ₽"],["Прогноз просмотров",formatNumber(views)],["Просмотры · факт",known.length?formatNumber(actual):"—"],["CPM · план",rate(planned,views)],["CPM · факт",rate(sum(known,"price"),actual)]];
  return `<div class="summary-plan">${metrics.map(([k,v])=>`<div><small>${k}</small><strong>${v}</strong></div>`).join("")}</div><p class="plan-note">Прогноз за ${m.contentType==="posts"?"48 ч":"30 дней"} · Факт по ${known.length} из ${live.length} публикаций с доступными счётчиками. ${m.contentType==="posts"?"":"Просмотры всего видео."}</p>`;
}
function rowPlan(p){
  if(!p.forecast)return "";
  const actual=p.status==="Опубликовано"?p.publicStats?.views:null;
  return `<small class="offer-line">Просмотры · план ${formatNumber(p.forecast)} / факт ${actual==null?"—":formatNumber(actual)} · CPM ${rate(p.price,p.forecast)} / ${rate(p.price,actual)}</small>`;
}

const initialDraft=structuredClone(campaignDraft);
let draftNumber=0, draftKey="";
function startPlan(){
  resetPlan(); addingPlacements=false;
  Object.assign(campaignDraft,structuredClone(initialDraft));
  draftKey="session-"+(++draftNumber);
}
function planKey(){
  if(addingPlacements)return activeCampaignId;
  if(!draftKey)draftKey="session-"+(++draftNumber);
  campaignLegalEntities[draftKey]=campaignDraft.legalEntityId;
  campaignAgencySchemes[draftKey]=campaignDraft.agencySchemeId||null;
  campaignEndAdvertisers[draftKey]=campaignDraft.endAdvertiserId||null;
  return draftKey;
}
function finishPlan(id){
  const name=campaignDraft.name.trim()||"РК "+draftNumber;
  const type=campaignDraft.contentType;
  const platform=campaignDraft.media.platforms[0]||"Наружная реклама";
  if(!addingPlacements){
    organizationMediaAssets();
    mockData[id]={title:"Управление рекламной кампанией",subtitle:name,platform,contentType:type,budget:selectionBudget(),cpm:campaignDraft.cpm,formats:[...campaignDraft.placements],placements:[]};
    mockData.campaigns.unshift({id,name,managementKey:id,group:null,budget:selectionBudget(),status:"Черновик",createdAt:new Date().toLocaleDateString("ru-RU")});
    placementCreativeStates[id]={};
    draftKey="";
  }
  const m=getCampaignManagement(id);
  if(type!=="outdoor") for(const item of cartPlacements()){
    const key=id+"-row-"+(m.placements.length+1);
    m.placements.push({...item,id:key,platform,channelId:key,channelName:item.name,name:item.offer,status:null,campaignId:id});
  }
  activeCampaignId=id; addingPlacements=false;
  renderCampaignCreatives();
}
