function renderAdvertiserStatistics(){
  const formats=mockData.campaignCreation.contentTypes;
  // Independent, illustrative campaign fixtures. Dates select placement cohorts, not event attribution windows.
  const campaigns=[
    {id:"p1",client:"Север",name:"Зимняя коллекция",format:"posts",budget:150000,rows:[
      ["Город говорит","Telegram","Пост",21,25000,"Опубликовано",68420,482,86,186,1826,"В срок"],
      ["Петербург сегодня","Telegram","Пост",22,18000,"Опубликовано",35200,294,32,104,780,"В срок"],
      ["Куда пойти","Telegram","Репост",24,12000,"Опубликовано",21800,105,14,43,360,"С опозданием"],
      ["Городские истории","VK","Пост",25,16000,"Опубликовано",null,null,null,null,220,"Отчёт получен"],
      ["Северный дневник","Max","Пост",26,9000,"Опубликовано",null,null,null,null,null,"Отчёт получен"],
      ["Планы на выходные","Telegram","Пост",28,22000,"Ждет публикации",null,null,null,null,null,"—"]]},
    {id:"p2",client:"Маяк",name:"Запуск приложения",format:"posts",budget:85000,rows:[
      ["Техника просто","Telegram","Пост",23,20000,"Опубликовано",43600,380,42,96,1100,"В срок"],
      ["Деловой город","Telegram","Репост",25,15000,"Опубликовано",26800,186,20,62,490,"В срок"],
      ["Новые продукты","VK","Пост",27,18000,"Опубликовано",null,null,null,null,310,"Отчёт получен"]]},
    {id:"v1",client:"Север",name:"Обзор новой линейки",format:"longVideo",budget:260000,rows:[
      ["Техника дома","YouTube","Нативный текст рекламодателя",21,80000,"Опубликовано",128000,3240,186,null,1240,"Видео доступно"],
      ["Большой обзор","YouTube","Видео рекламодателя",24,65000,"Опубликовано",86500,1890,103,null,710,"Видео доступно"],
      ["Городская студия","VK Video","Нативное объявление спонсора видео",25,45000,"Опубликовано",null,null,null,null,370,"Отчёт получен"],
      ["В кадре","YouTube","Нативный текст рекламодателя",28,50000,"Ждет публикации",null,null,null,null,null,"—"]]},
    {id:"s1",client:"Маяк",name:"Короткие видео — ноябрь",format:"shortForm",budget:120000,rows:[
      ["Минутный обзор","YouTube Shorts","Баннер",21,24000,"Опубликовано",82500,1640,65,null,180,"Видео доступно"],
      ["Просто и быстро","YouTube Shorts","Half screen",23,18000,"Опубликовано",61900,990,42,null,null,"Видео доступно"],
      ["Город в клипах","VK Clips","Анимационный баннер",25,22000,"Опубликовано",null,null,null,null,240,"Отчёт получен"],
      ["День за минуту","TikTok","Баннер",26,19000,"Опубликовано",null,null,null,null,null,"Отчёт получен"],
      ["В движении","VK Clips","Half screen",28,17000,"Ждет публикации",null,null,null,null,null,"—"]]},
    {id:"o1",client:"Север",name:"Наружка · Петербург",format:"outdoor",budget:280000,rows:[
      ["Московский пр., 109","Наружная реклама","Биллборд",21,60000,"Опубликовано",null,null,null,null,86,"Фото получено"],
      ["Лиговский пр., 52","Наружная реклама","Цифровой экран",21,85000,"Опубликовано",null,null,null,null,140,"Отчёт получен"],
      ["Каменноостровский пр., 35","Наружная реклама","Сити",23,42000,"Опубликовано",null,null,null,null,54,"Фото получено"],
      ["Невский пр., 90","Наружная реклама","Пиллар",25,38000,"Опубликовано",null,null,null,null,null,"Ожидается отчёт"],
      ["Пулковское ш., 15","Наружная реклама","Биллборд",28,45000,"Ждет публикации",null,null,null,null,null,"—"]]}
  ];
  const state={format:"posts",platform:"Telegram",client:"all",campaign:"all",placement:"all",period:"all",status:"all",metric:"clicks",sort:"date",desc:false,detail:null};
  const num=(v,d=0)=>v==null?"—":v.toLocaleString("ru-RU",{minimumFractionDigits:d,maximumFractionDigits:d});
  const money=(v,d=0)=>v==null?"—":num(v,d)+" ₽";
  const sum=(rows,k)=>rows.reduce((s,r)=>s+(r[k]??0),0);
  const esc=v=>String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const options=(values,current)=>values.map(([v,t])=>`<option value="${esc(v)}" ${v===current?"selected":""}>${esc(t)}</option>`).join("");
  const unpack=(c,r,i)=>({id:c.id+"-"+i,campaign:c.name,client:c.client,name:r[0],platform:r[1],placement:r[2],day:r[3],cost:r[4],status:r[5],views:r[6],likes:r[7],comments:r[8],shares:r[9],clicks:r[10],proof:r[11]});
  const draw=()=>{
    const fmt=formats[state.format],outdoor=state.format==="outdoor";
    const available=campaigns.filter(c=>c.format===state.format&&(state.client==="all"||c.client===state.client));
    if(!available.some(c=>c.id===state.campaign))state.campaign="all";
    const chosen=available.filter(c=>state.campaign==="all"||c.id===state.campaign);
    const rows=chosen.flatMap(c=>c.rows.map((r,i)=>unpack(c,r,i))).filter(r=>(state.platform==="all"||r.platform===state.platform)&&(state.placement==="all"||r.placement===state.placement)&&(state.period==="all"||(state.period==="early"?r.day<=24:r.day>=25))&&(state.status==="all"||r.status===state.status));
    const tgOnly=state.platform==="Telegram", youtubeOnly=["YouTube","YouTube Shorts"].includes(state.platform);
    const published=rows.filter(r=>r.status==="Опубликовано"), tracked=published.filter(r=>r.clicks!=null), tg=published.filter(r=>r.platform==="Telegram"&&r.views!=null);
    const trackedCost=sum(tracked,"cost"),clicks=tracked.length?sum(tracked,"clicks"):null,views=tg.length?sum(tg,"views"):null,eng=tg.length?sum(tg,"likes")+sum(tg,"comments")+sum(tg,"shares"):null;
    const matched=tg.filter(r=>r.clicks!=null);
    const ctr=matched.length?100*sum(matched,"clicks")/sum(matched,"views"):null;
    const cpc=clicks?trackedCost/clicks:null,cpm=views?1000*sum(tg,"cost")/views:null;
    const hasTg=tgOnly,showVideo=youtubeOnly,showMedia=hasTg||showVideo;
    if(state.metric==="views"&&!hasTg)state.metric="clicks";
    const kpi=(title,value,sub)=>`<div class="sd-kpi"><span>${title}</span><strong>${value}</strong><small>${sub}</small></div>`;
    const activeCost=sum(published,"cost");
    const kpis=[kpi("Стоимость размещений",money(sum(rows,"cost")),"По выбранным заказам"),kpi("Опубликовано",num(published.length)+" / "+num(rows.length),"По статусам в Плеяде")];
    if(hasTg)kpis.push(kpi("Просмотры постов",num(views),"За первые 24 ч · не охват"),kpi("CPM",money(cpm,2),"По просмотрам постов"));
    kpis.push(kpi(outdoor?"Переходы по QR":"Переходы",num(clicks),`${tracked.length} из ${published.length} опубликованных с трекингом`),kpi("CPC",money(cpc,2),"По размещениям с трекингом"));
    if(hasTg)kpis.push(kpi("CTR",ctr==null?"—":num(ctr,2)+"%","Переходы / просмотры · 24 ч"),kpi("ERR",views?num(eng/views*100,2)+"%":"—","Взаимодействия / просмотры"));
    else kpis.push(kpi("Стоимость опубликованных",money(activeCost),"Не сумма списаний"));
    // Chart is a cohort view: results attributed to publication date, not fabricated daily event logs.
    const days=Array.from({length:8},(_,i)=>i+21);
    const graphRows=state.metric==="views"?tg:tracked;
    const series=days.map(day=>({day,value:graphRows.some(r=>r.day===day)?sum(graphRows.filter(r=>r.day===day),state.metric==="views"?"views":"clicks"):null}));
    const max=Math.max(1,...series.map(p=>p.value??0));
    const ceiling=Math.ceil(max/(max>10000?10000:max>1000?500:100))* (max>10000?10000:max>1000?500:100);
    const chart=`<svg viewBox="0 0 640 220" role="img" aria-label="Результат размещений по дате выхода" class="sd-chart">${[0,.25,.5,.75,1].map(f=>`<line x1="56" x2="626" y1="${180-f*152}" y2="${180-f*152}" stroke="#e4e7ec"/><text x="48" y="${184-f*152}" text-anchor="end">${num(ceiling*f)}</text>`).join("")}${series.map((p,i)=>{const x=76+i*71,h=p.value==null?0:p.value/ceiling*152;return `<g>${p.value==null?"":`<rect x="${x-18}" y="${180-h}" width="36" height="${h}" rx="4" fill="#4265d8"><title>${p.day}.11 — ${num(p.value)}</title></rect>`}<text x="${x}" y="202" text-anchor="middle">${p.day}.11</text></g>`}).join("")}</svg>`;
    const rank=[...tracked].sort((a,b)=>b.clicks-a.clicks).slice(0,4);
    const statusRows=[["Опубликовано",published.length,"#5b79ce"],["Ждет публикации",rows.filter(r=>r.status==="Ждет публикации").length,"#c4cbd9"]];
    const columns=[["name",outdoor?"Адрес / носитель":"Площадка"],["campaign","Кампания"],["date",outdoor?"Начало":"Дата выхода"],["cost","Стоимость"]];
    if(showMedia)columns.push(["views",hasTg?"Просмотры":"Просмотры видео"],["likes",hasTg?"Реакции":"Лайки"],["comments","Комментарии"]);
    if(hasTg)columns.push(["shares","Пересылки"],["cpm","CPM"]);
    columns.push(["clicks",outdoor?"QR-переходы":"Переходы"],["cpc","CPC"]);
    if(hasTg)columns.push(["ctr","CTR"]);
    columns.push(["status","Статус"]);
    const field=(r,k)=>k==="date"?r.day:k==="cpm"?r.views?1000*r.cost/r.views:null:k==="cpc"?r.clicks?r.cost/r.clicks:null:k==="ctr"?r.views&&r.clicks!=null?100*r.clicks/r.views:null:r[k];
    const sorted=[...rows].sort((a,b)=>{let x=field(a,state.sort),y=field(b,state.sort);if(x==null)return y==null?0:1;if(y==null)return -1;return (typeof x==="number"?x-y:String(x).localeCompare(String(y),"ru"))*(state.desc?-1:1)});
    const cell=(r,k)=>{const v=field(r,k);if(k==="name")return `<strong>${esc(r.name)}</strong><small>${esc(r.platform)} · ${esc(r.placement)}</small>`;if(k==="date")return r.status==="Опубликовано"?`${r.day}.11.2026`:`${r.day}.11 · план`;if(k==="cost"||k==="cpm"||k==="cpc")return money(v,k==="cost"?0:2);if(k==="ctr")return v==null?"—":num(v,2)+"%";if(k==="status")return `<span class="sd-status ${r.status==="Опубликовано"?"sd-done":""}">${esc(r.status)}</span>`;return typeof v==="number"?num(v):esc(v??"—")};
    const detail=rows.find(r=>r.id===state.detail);
    screen.innerHTML=`<div class="sd-root"><div class="page-header sd-heading"><div><h1>Статистика</h1><p>Результаты рекламных кампаний</p></div><span class="sd-demo">Демонстрационные данные</span></div>
      <div class="sd-tabs">${Object.entries(formats).map(([k,v])=>`<button type="button" class="${state.format===k?"active":""}" data-sd-format="${k}">${v.label}</button>`).join("")}</div>
      <div class="sd-filters panel">
        <div class="field"><label>Рекламодатель</label><select id="sd-client">${options([["all","Все рекламодатели"],...Array.from(new Set(campaigns.filter(c=>c.format===state.format).map(c=>c.client))).map(x=>[x,x])],state.client)}</select></div>
        <div class="field"><label>Кампания</label><select id="sd-campaign">${options([["all","Все кампании"],...available.map(c=>[c.id,c.name])],state.campaign)}</select></div>
        <div class="field"><label>Платформа</label><select id="sd-platform">${options([["all","Все платформы"],...fmt.platforms.map(p=>[p,p])],state.platform)}</select></div>
        <div class="field"><label>Размещение</label><select id="sd-placement">${options([["all","Все форматы"],...fmt.placements.map(p=>[p,p])],state.placement)}</select></div>
        <div class="field"><label>Дата выхода / план</label><select id="sd-period">${options([["all","21–28 ноября"],["early","21–24 ноября"],["late","25–28 ноября"]],state.period)}</select></div>
        <div class="field"><label>Статус</label><select id="sd-status">${options([["all","Все статусы"],["Опубликовано","Опубликовано"],["Ждет публикации","Ждет публикации"]],state.status)}</select></div>
      </div>
      <div class="sd-context"><span>${chosen.length} камп. · ${rows.length} размещений</span><span>${hasTg?"Просмотры и переходы по постам за первые 24 часа":showVideo?"Публичные счётчики всего видео, не рекламной интеграции":outdoor?"Контакты с наружной рекламой не измеряются":"Публичные медиапоказатели не объединяются между платформами"}</span></div>
      <div class="sd-kpis">${kpis.join("")}</div>
      <div class="sd-grid"><section class="panel sd-chart-panel"><div class="sd-panel-head"><div><h2>Результат по дате выхода</h2><p>Результаты сгруппированы по дате размещения</p></div>${hasTg?`<select id="sd-metric">${options([["clicks","Переходы"],["views","Просмотры"]],state.metric)}</select>`:`<span class="sd-muted">${outdoor?"QR-переходы":"Переходы"}</span>`}</div>${graphRows.length?chart:`<div class="sd-empty">Нет измеренных результатов за выбранный период</div>`}</section>
      <section class="panel sd-delivery"><h2>Исполнение размещений</h2><div class="sd-delivery-count"><strong>${published.length}</strong><span>из ${rows.length} опубликовано</span></div><div class="sd-stack">${statusRows.map(([n,v,c])=>`<div style="width:${rows.length?v/rows.length*100:0}%;background:${c}"></div>`).join("")}</div>${statusRows.map(([n,v,c])=>`<div class="sd-legend"><i style="background:${c}"></i><span>${n}</span><strong>${v}</strong></div>`).join("")}${hasTg?`<div class="sd-divider"></div><div class="sd-legend"><span>В срок</span><strong>${published.filter(r=>r.proof==="В срок").length}</strong></div><div class="sd-legend"><span>С опозданием</span><strong>${published.filter(r=>r.proof==="С опозданием").length}</strong></div>`:outdoor?`<div class="sd-divider"></div><div class="sd-legend"><span>Подтверждения получены</span><strong>${published.filter(r=>r.proof.includes("получен")).length}</strong></div><small class="sd-muted">По отчётам контрагентов</small>`:""}</section></div>
      <section class="panel sd-rank"><div class="sd-panel-head"><div><h2>${outdoor?"Носители":"Размещения"} по переходам</h2><p>Только размещения с собственным трекингом</p></div></div>${rank.length?rank.map(r=>`<div class="sd-rank-row"><span>${esc(r.name)}</span><div class="sd-rank-track"><i style="width:${100*r.clicks/Math.max(1,rank[0].clicks)}%"></i></div><strong>${num(r.clicks)}</strong><small>${money(r.cost/r.clicks,2)} / переход</small></div>`).join(""):`<div class="sd-empty">Нет данных о переходах</div>`}</section>
      <section class="panel sd-table-panel"><div class="sd-panel-head"><div><h2>Размещения</h2><p>${rows.length} строк · нажмите на размещение для деталей</p></div></div><div class="sd-scroll"><table><thead><tr>${columns.map(([k,t])=>`<th><button data-sd-sort="${k}">${t}${state.sort===k?(state.desc?" ↓":" ↑"):""}</button></th>`).join("")}</tr></thead><tbody>${sorted.map(r=>`<tr data-sd-row="${r.id}" tabindex="0" role="button" aria-label="${esc(r.name)}">${columns.map(([k])=>`<td>${cell(r,k)}</td>`).join("")}</tr>`).join("")}</tbody></table>${rows.length?"":`<div class="sd-empty">Нет размещений по выбранным фильтрам</div>`}</div><p class="sd-foot">— нет данных или измерение не предусмотрено. ${hasTg?"Просмотры не являются уникальным охватом.":showVideo?"Счётчики относятся ко всему видео; не измеряем просмотры рекламного сегмента.":""} ${outdoor?"Фото и отчёты не являются независимой проверкой.":""}</p></section>
      ${detail?`<div class="sd-overlay" id="sd-overlay"><aside class="sd-drawer"><button class="secondary-button" id="sd-close">Закрыть</button><h2>${esc(detail.name)}</h2><p>${esc(detail.campaign)} · ${esc(detail.placement)}</p><dl>${[["Стоимость",money(detail.cost)],["Статус",detail.status],["Дата выхода / план",detail.day+".11.2026"],["Подтверждение / проверка",detail.proof],["Переходы",num(detail.clicks)],["CPC",money(field(detail,"cpc"),2)],...(detail.views!=null?[["Просмотры "+(detail.platform==="Telegram"?"поста":"видео"),num(detail.views)],["Реакции / лайки",num(detail.likes)],["Комментарии",num(detail.comments)]]:[]),...(detail.shares!=null?[["Пересылки",num(detail.shares)],["CPM",money(field(detail,"cpm"),2)],["CTR",detail.clicks==null?"—":num(field(detail,"ctr"),2)+"%"]]:[])].map(([k,v])=>`<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl><p class="sd-foot">Демонстрационное размещение. Отсутствующие данные не заменяются нулями.</p></aside></div>`:""}
    </div>`;
    screen.querySelectorAll("[data-sd-format]").forEach(b=>b.onclick=()=>{state.format=b.dataset.sdFormat;state.platform={posts:"Telegram",longVideo:"YouTube",shortForm:"YouTube Shorts",outdoor:"Наружная реклама"}[state.format];state.client=state.campaign=state.placement=state.period=state.status="all";state.metric="clicks";state.sort="date";state.desc=false;state.detail=null;draw()});
    ["client","campaign","platform","placement","period","status","metric"].forEach(k=>{const el=screen.querySelector("#sd-"+k);if(el)el.onchange=()=>{state[k]=el.value;state.detail=null;draw()}});
    screen.querySelectorAll("[data-sd-sort]").forEach(b=>b.onclick=()=>{const k=b.dataset.sdSort;state.desc=state.sort===k?!state.desc:["views","clicks","cost","likes","comments","shares"].includes(k);state.sort=k;draw()});
    screen.querySelectorAll("[data-sd-row]").forEach(r=>{const open=()=>{state.detail=r.dataset.sdRow;draw()};r.onclick=open;r.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();open()}}});
    const close=screen.querySelector("#sd-close");if(close)close.onclick=()=>{state.detail=null;draw()};
    const overlay=screen.querySelector("#sd-overlay");if(overlay)overlay.onclick=e=>{if(e.target===overlay){state.detail=null;draw()}};
  };
  draw();
}
