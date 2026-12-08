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


  // Demo observations, not live API responses. All dates in the chart are calendar dates.
  const snapshots={
    "p1-0":[70000,73800,76400,78900,80120],
    "p1-1":[35200,35200,35200,35200,35200],
    "p1-2":[21800,24100,25200,26300,27000],
    "p2-0":[43600,45100,48000,49200,50100],
    "p2-1":[26800,26800,26800,26800,26800]
  };
  const lastDate=["27.11","29.11","02.12","05.12","08.12"];
  const outdoorData={
    "o1-0":{district:"Московский",pos:[56,78],period:"21.11–20.12",proof:"Фотоотчёт получен"},
    "o1-1":{district:"Центральный",pos:[60,41],period:"21.11–20.12",proof:"Отчёт получен"},
    "o1-2":{district:"Петроградский",pos:[34,28],period:"23.11–22.12",proof:"Фотоотчёт получен"},
    "o1-3":{district:"Центральный",pos:[48,43],period:"25.11–24.12",proof:"Ожидается отчёт"},
    "o1-4":{district:"Московский",pos:[67,88],period:"28.11–27.12",proof:"—"},
    "o1-5":{district:"Василеостровский",pos:[20,43],period:"24.11–23.12",proof:"Отчёт получен"},
    "o1-6":{district:"Приморский",pos:[23,14],period:"22.11–21.12",proof:"Отчёт получен"}
  };
  campaigns.find(c=>c.id==="o1").rows.push(
    ["Средний пр. В.О., 48","Наружная реклама","Цифровой экран",24,72000,"Опубликовано",null,null,null,null,null,"Отчёт получен"],
    ["Савушкина, 118","Наружная реклама","Цифровой экран",22,63000,"Опубликовано",null,null,null,null,null,"Отчёт получен"]
  );
  const state={format:"posts",client:"all",campaign:"all",platform:"Telegram",placement:"all",period:"all",metric:"views",sort:"date",desc:false,detail:null,tracking:false};
  const num=(v,d=0)=>v==null?"—":v.toLocaleString("ru-RU",{minimumFractionDigits:d,maximumFractionDigits:d});
  const money=(v,d=0)=>v==null?"—":num(v,d)+" ₽";
  const esc=v=>String(v??"—").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const opts=(a,v)=>a.map(([k,t])=>`<option value="${esc(k)}" ${k===v?"selected":""}>${esc(t)}</option>`).join("");
  const sum=(rr,k)=>rr.reduce((s,r)=>s+(r[k]??0),0);
  const all=campaigns.flatMap(c=>c.rows.map((r,i)=>{
    const id=c.id+"-"+i,h=snapshots[id];
    return {id,format:c.format,client:c.client,campaign:c.name,name:r[0],platform:r[1],placement:r[2],day:r[3],cost:r[4],status:r[5],views:h?h[h.length-1]:r[6],likes:r[7],comments:r[8],shares:r[9],clicks:r[10],proof:r[11],history:h,...(outdoorData[id]||{}),stopped:["p1-1","p2-1"].includes(id)};
  }));
  const kpi=(title,v,sub="")=>`<div class="sd-kpi"><span>${title}</span><strong>${v}</strong>${sub?`<small>${sub}</small>`:""}</div>`;
  const panel=(title,sub,content,cl="")=>`<section class="panel ${cl}"><div class="sd-panel-head"><div><h2>${title}</h2>${sub?`<p>${sub}</p>`:""}</div></div>${content}</section>`;
  const field=(id,label,a,v)=>`<div class="field"><label for="sd-${id}">${label}</label><select id="sd-${id}">${opts(a,v)}</select></div>`;
  const empty=t=>`<div class="sd-empty">${t}</div>`;
  const chart=(vals,dates,label)=>{
    const max=Math.max(1,...vals),step=max>100000?100000:max>10000?10000:1000,ceil=Math.ceil(max/step)*step;
    const x=i=>66+i*555/(dates.length-1),y=v=>170-v/ceil*145;
    const path=vals.map((v,i)=>`${x(i)},${y(v)}`).join(" ");
    return `<svg class="sd-chart" viewBox="0 0 640 210" role="img" aria-label="${esc(label)}">${[0,.25,.5,.75,1].map(f=>`<line x1="66" x2="625" y1="${y(ceil*f)}" y2="${y(ceil*f)}" stroke="#e4e7ec"/><text x="58" y="${y(ceil*f)+4}" text-anchor="end">${num(ceil*f)}</text>`).join("")}<polygon points="${x(0)},170 ${path} ${x(vals.length-1)},170" fill="#4265d8" opacity=".07"/><polyline points="${path}" fill="none" stroke="#4265d8" stroke-width="2.8"/>${vals.map((v,i)=>`<circle cx="${x(i)}" cy="${y(v)}" r="3.5" fill="#4265d8"><title>${dates[i]}: ${num(v)}</title></circle>`).join("")}${dates.map((d,i)=>`<text x="${x(i)}" y="194" text-anchor="middle">${d}</text>`).join("")}</svg>`;
  };
  const map=rows=>`<div class="sd-map" aria-label="Схема адресной программы"><svg viewBox="0 0 420 230" preserveAspectRatio="none"><rect width="420" height="230" fill="#eef1f4"/><path d="M-20 110 Q70 65 135 107 T245 80 T440 32" stroke="#bdcfdf" stroke-width="30" fill="none"/><path d="M110 -20 Q102 57 155 108 T180 250" stroke="#bdcfdf" stroke-width="13" fill="none"/>${Array.from({length:13},(_,i)=>`<path d="M${i*38-110} -10 L${i*38+25} 240" stroke="#fff" stroke-width="3"/><path d="M-10 ${i*25-30} L430 ${i*25-65}" stroke="#fff" stroke-width="3"/>`).join("")}</svg>${rows.filter(r=>r.pos).map(r=>`<button class="sd-map-pin ${r.placement==="Цифровой экран"?"sd-pin-digital":""} ${r.status!=="Опубликовано"?"sd-pin-plan":""}" style="left:${r.pos[0]}%;top:${r.pos[1]}%" data-sd-row="${r.id}" title="${esc(r.name)}" aria-label="${esc(r.name)}">${r.placement==="Цифровой экран"?"▣":"●"}</button>`).join("")}</div><div class="sd-map-legend"><span>● Статическая наружка</span><span>▣ Цифровые экраны</span><span>Серые — ожидают размещения</span></div><p class="sd-foot">Схема карты для макета. Точки открывают размещения.</p>`;
  const draw=()=>{
    const outdoor=state.format==="outdoor",video=["longVideo","shortForm"].includes(state.format),fmt=formats[state.format];
    const available=campaigns.filter(c=>c.format===state.format&&(state.client==="all"||c.client===state.client));
    if(!available.some(c=>c.id===state.campaign))state.campaign="all";
    const chosen=available.filter(c=>state.campaign==="all"||c.id===state.campaign);
    const rows=all.filter(r=>chosen.some(c=>r.id.startsWith(c.id+"-"))&&(outdoor||state.platform==="all"||r.platform===state.platform)&&(state.placement==="all"||r.placement===state.placement)&&(state.period==="all"||(state.period==="early"?r.day<=24:r.day>=25)));
    const pub=rows.filter(r=>r.status==="Опубликовано"),tg=pub.filter(r=>r.platform==="Telegram"&&r.history),yt=pub.filter(r=>["YouTube","YouTube Shorts"].includes(r.platform)&&r.views!=null);
    const tracked=pub.filter(r=>!outdoor&&r.clicks!=null),isTg=state.format==="posts"&&(state.platform==="Telegram"||state.platform==="all"),isYt=video&&["all","YouTube","YouTube Shorts"].includes(state.platform);
    const total=tg.length?sum(tg,"views"):null,eng=tg.length?sum(tg,"likes")+sum(tg,"comments")+sum(tg,"shares"):null;
    const cpm=total?sum(tg,"cost")*1000/total:null,err=total?100*eng/total:null;
    const kpis=[];
    let main="",note="";
    if(isTg&&tg.length){
      kpis.push(kpi("Просмотры постов",num(total),`Telegram · ${tg.length} из ${pub.length} опубликованных`),kpi("Реакции",num(sum(tg,"likes"))),kpi("Комментарии",num(sum(tg,"comments"))),kpi("Пересылки",num(sum(tg,"shares"))),kpi("CPM по просмотрам",money(cpm,2),"Стоимость измеренных размещений"),kpi("ERR",num(err,2)+"%","Взаимодействия / просмотры"));
      const cumulative=lastDate.map((_,i)=>tg.reduce((n,r)=>n+r.history[i],0));
      const growth=cumulative.slice(1).map((v,i)=>v-cumulative[i]);
      const dates=state.metric==="growth"?lastDate.slice(1):lastDate;
      const vals=state.metric==="growth"?growth:cumulative;
      main=panel("Динамика просмотров","Сумма последних наблюдаемых счётчиков выбранных публикаций",`<div class="sd-chart-controls"><button data-sd-metric="views" class="${state.metric==="views"?"active":""}">Всего просмотров</button><button data-sd-metric="growth" class="${state.metric==="growth"?"active":""}">Прирост между снимками</button></div>${chart(vals,dates,state.metric==="growth"?"Прирост просмотров":"Накопленные просмотры")}<p class="sd-foot">После удаления публикации сохраняется последний известный счётчик. Просмотры не равны уникальному охвату.</p>`);
      note=`Данные Telegram · ${tg.length} из ${pub.length} опубликованных размещений с медиастатистикой.`;
    }else if(outdoor){
      main=panel("Карта размещений","Вся адресная программа · статические и цифровые носители",map(rows));
      note="Данных об аудитории нет: OTS, охват, частота и выходы DOOH требуют отдельного источника.";
    }else if(isYt&&yt.length){
      main=`<div class="sd-info"><strong>Статистика видео</strong><span>Публичные просмотры, лайки и комментарии доступны по отдельным роликам. Они относятся ко всему видео, а не к рекламной интеграции.</span></div>`;
      note=`YouTube · ${yt.length} из ${pub.length} опубликованных роликов со счётчиками.`;
    }else{
      const noData=rows.length===0?"Нет размещений по выбранным фильтрам.":!pub.length?"Публикации пока не вышли.":"Автоматический доступ к счётчикам этой платформы пока не подтверждён.";
      main=panel("Медиастатистика","",empty(noData));
    }
    const columns=[["name",outdoor?"Адрес / носитель":"Площадка"],["campaign","Кампания"],["date","Дата выхода"]];
    if(isTg)columns.push(["views","Просмотры"],["likes","Реакции"],["comments","Комментарии"],["shares","Пересылки"],["err","ERR"],["cpm","CPM"]);
    if(isYt)columns.push(["views","Просмотры видео"],["likes","Лайки видео"],["comments","Комментарии"]);
    if(outdoor)columns.push(["period","Период"],["proof","Отчёт оператора"]);
    if(state.tracking&&!outdoor)columns.push(["clicks","Переходы"]);
    columns.push(["cost","Стоимость"],["status","Статус"]);
    const val=(r,k)=>k==="date"?r.day:k==="cpm"?r.history&&r.views?r.cost*1000/r.views:null:k==="err"?r.history&&r.views?100*(r.likes+r.comments+r.shares)/r.views:null:r[k];
    const sorted=[...rows].sort((a,b)=>{const x=val(a,state.sort),y=val(b,state.sort);if(x==null)return y==null?0:1;if(y==null)return -1;return (typeof x==="number"?x-y:String(x).localeCompare(String(y),"ru"))*(state.desc?-1:1)});
    const cell=(r,k)=>{const v=val(r,k);if(k==="name")return `<strong>${esc(r.name)}</strong><small>${esc(r.platform)} · ${esc(r.placement)}</small>${r.stopped?`<small>Последний счётчик · пост снят</small>`:""}`;if(k==="date")return `${r.day}.11${r.status!=="Опубликовано"?" · план":""}`;if(k==="status")return `<span class="sd-status ${r.status==="Опубликовано"?"sd-done":""}">${esc(v)}</span>`;if(["cost","cpm"].includes(k))return money(v,k==="cost"?0:2);if(k==="err")return v==null?"—":num(v,2)+"%";return typeof v==="number"?num(v):esc(v)};
    const table=panel("Размещения",`${rows.length} размещений · стоимость ${money(sum(rows,"cost"))}`,`<div class="sd-scroll"><table><thead><tr>${columns.map(([k,t])=>`<th><button data-sd-sort="${k}">${t}${state.sort===k?(state.desc?" ↓":" ↑"):""}</button></th>`).join("")}</tr></thead><tbody>${sorted.map(r=>`<tr data-sd-row="${r.id}" tabindex="0" role="button" aria-label="${esc(r.name)}">${columns.map(([k])=>`<td>${cell(r,k)}</td>`).join("")}</tr>`).join("")}</tbody></table>${rows.length?"":empty("Нет размещений")}</div><p class="sd-foot">— нет данных или показатель неприменим. ${outdoor?"Отчёты предоставлены оператором и не являются независимой верификацией.":""}</p>`,"sd-table-panel");
    const detail=rows.find(r=>r.id===state.detail);
    const detailRows=detail?[["Кампания",detail.campaign],["Формат",detail.placement],["Статус",detail.status],["Стоимость",money(detail.cost)],...(detail.history?[["Просмотры поста",num(detail.views)],["Реакции",num(detail.likes)],["Комментарии",num(detail.comments)],["Пересылки",num(detail.shares)],["ERR",num(val(detail,"err"),2)+"%"],["CPM",money(val(detail,"cpm"),2)],["Актуальность",detail.stopped?"Последнее наблюдение до снятия поста":"08.12.2026"]]:detail.views!=null?[["Просмотры видео",num(detail.views)],["Лайки",num(detail.likes)],["Комментарии",num(detail.comments)]]:[]),...(detail.format==="outdoor"?[["Период",detail.period],["Район",detail.district],["Отчёт оператора",detail.proof]]:detail.clicks!=null?[["Переходы по трекинговой ссылке",num(detail.clicks)]]:[])]:[];
    screen.innerHTML=`<div class="sd-root sd-compact"><div class="page-header sd-heading"><div><h1>Статистика</h1><p>Результаты рекламных размещений</p></div><span class="sd-demo">Демонстрационные данные</span></div>
      <div class="sd-tabs">${Object.entries(formats).map(([k,v])=>`<button data-sd-format="${k}" class="${state.format===k?"active":""}">${v.label}</button>`).join("")}</div>
      <div class="panel sd-filters">${field("client","Рекламодатель",[["all","Все рекламодатели"],...Array.from(new Set(campaigns.filter(c=>c.format===state.format).map(c=>c.client))).map(x=>[x,x]),...(state.client!=="all"&&!campaigns.some(c=>c.format===state.format&&c.client===state.client)?[[state.client,state.client]]:[])],state.client)}${field("campaign","Кампания",[["all","Все кампании"],...available.map(c=>[c.id,c.name])],state.campaign)}${!outdoor?field("platform","Платформа",[["all","Все платформы"],...fmt.platforms.map(p=>[p,p])],state.platform):""}${field("placement","Формат размещения",[["all","Все форматы"],...fmt.placements.map(p=>[p,p])],state.placement)}${field("period","Дата выхода",[["all","Все даты"],["early","21–24 ноября"],["late","25–28 ноября"]],state.period)}</div>
      ${note?`<div class="sd-context"><span>${esc(note)}</span></div>`:""}
      ${kpis.length?`<div class="sd-kpis">${kpis.join("")}</div>`:""}
      ${main}
      ${!outdoor&&tracked.length?`<div class="sd-track-option"><label><input id="sd-tracking" type="checkbox" ${state.tracking?"checked":""}> Показать переходы по трекинговым ссылкам</label><small>Доступны у ${tracked.length} из ${pub.length} опубликованных размещений</small></div>`:""}
      ${table}
      ${detail?`<div class="sd-overlay" id="sd-overlay"><aside class="sd-drawer"><button class="secondary-button" id="sd-close">Закрыть</button><h2>${esc(detail.name)}</h2><dl>${detailRows.map(([k,v])=>`<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl><p class="sd-foot">Демонстрационные данные.</p></aside></div>`:""}
      </div>`;
    screen.querySelectorAll("[data-sd-format]").forEach(b=>b.onclick=()=>{state.format=b.dataset.sdFormat;state.platform={posts:"Telegram",longVideo:"YouTube",shortForm:"YouTube Shorts",outdoor:"all"}[state.format];state.campaign=state.placement="all";state.sort="date";state.desc=false;state.detail=null;state.tracking=false;draw()});
    ["client","campaign","platform","placement","period"].forEach(k=>{const el=screen.querySelector("#sd-"+k);if(el)el.onchange=()=>{state[k]=el.value;state.detail=null;draw()}});
    const tracking=screen.querySelector("#sd-tracking");if(tracking)tracking.onchange=()=>{state.tracking=tracking.checked;draw()};
    screen.querySelectorAll("[data-sd-metric]").forEach(b=>b.onclick=()=>{state.metric=b.dataset.sdMetric;draw()});
    screen.querySelectorAll("[data-sd-sort]").forEach(b=>b.onclick=()=>{const k=b.dataset.sdSort;state.desc=state.sort===k?!state.desc:k!=="date";state.sort=k;draw()});
    screen.querySelectorAll("[data-sd-row]").forEach(r=>{const open=()=>{state.detail=r.dataset.sdRow;draw()};r.onclick=open;if(r.tagName==="TR")r.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();open()}}});
    const close=screen.querySelector("#sd-close");if(close)close.onclick=()=>{state.detail=null;draw()};
    const overlay=screen.querySelector("#sd-overlay");if(overlay)overlay.onclick=e=>{if(e.target===overlay){state.detail=null;draw()}};
  };
  draw();
}
