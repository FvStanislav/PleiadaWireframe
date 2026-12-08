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

  // Fixed fixture snapshots: each series begins at publication and ends on the demo observation date.
  const history={
    "p1-0":{plan:60000,after:[68420,72100,75400,77800,80120],permanent:true},
    "p1-1":{plan:40000,after:[35200,35200,35200,35200,35200],permanent:false},
    "p1-2":{plan:20000,after:[21800,24100,25200,26300,27000],permanent:true},
    "p2-0":{plan:40000,after:[43600,45100,48000,49200,50100],permanent:true},
    "p2-1":{plan:35000,after:[26800,26800,26800,26800,26800],permanent:false}
  };
  // End of paid period snapshots are the first observation. Expired posts retain their last recorded value.
  const outdoorData={
    "o1-0":{district:"Московский",pos:[56,78],ots:320000,plan:300000,proof:"Фотоотчёт",days:"21.11–20.12"},
    "o1-1":{district:"Центральный",pos:[60,41],ots:410000,plan:430000,plays:8160,playsPlan:8400,proof:"Логи оператора",days:"21.11–20.12"},
    "o1-2":{district:"Петроградский",pos:[34,28],ots:180000,plan:170000,proof:"Фотоотчёт",days:"23.11–22.12"},
    "o1-3":{district:"Центральный",pos:[48,43],ots:210000,plan:200000,proof:"Ожидается отчёт",days:"25.11–24.12"},
    "o1-4":{district:"Московский",pos:[67,88],proof:"—",days:"28.11–27.12"},
    "o1-5":{district:"Василеостровский",pos:[20,43],ots:240000,plan:250000,plays:5640,playsPlan:6000,proof:"Логи оператора",days:"24.11–23.12"},
    "o1-6":{district:"Приморский",pos:[23,14],ots:190000,plan:180000,plays:7200,playsPlan:7200,proof:"Логи оператора",days:"22.11–21.12"}
  };
  campaigns.find(c=>c.id==="o1").rows.push(
    ["Средний пр. В.О., 48","Наружная реклама","Цифровой экран",24,72000,"Опубликовано",null,null,null,null,null,"Отчёт получен"],
    ["Савушкина, 118","Наружная реклама","Цифровой экран",22,63000,"Опубликовано",null,null,null,null,null,"Отчёт получен"]
  );
  const state={format:"overview",platform:"all",client:"Север",campaign:"all",placement:"all",period:"all",status:"all",outdoor:"all",audience:false,logs:true,metric:"cumulative",sort:"date",desc:false,detail:null,library:"all"};
  const labels={overview:"Сводка",...Object.fromEntries(Object.entries(formats).map(([k,v])=>[k,v.label]))};
  const num=(v,d=0)=>v==null?"—":v.toLocaleString("ru-RU",{minimumFractionDigits:d,maximumFractionDigits:d});
  const money=(v,d=0)=>v==null?"—":num(v,d)+" ₽";
  const sum=(r,k)=>r.reduce((s,x)=>s+(x[k]??0),0);
  const esc=v=>String(v??"—").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const opts=(a,v)=>a.map(([k,t])=>`<option value="${esc(k)}" ${k===v?"selected":""}>${esc(t)}</option>`).join("");
  const unique=(r,k)=>new Set(r.map(x=>x[k]).filter(Boolean)).size;
  const pct=(a,b)=>b?100*a/b:null;
  const delta=v=>v==null?"—":(v>0?"+":"")+num(v,1)+"%";
  const tone=v=>v==null?"":v>=0?"sd-positive":"sd-negative";
  const unpack=(c,r,i)=>{
    const id=c.id+"-"+i,h=history[id],o=outdoorData[id]||{};
    return {id,format:c.format,client:c.client,campaign:c.name,name:r[0],platform:r[1],placement:r[2],day:r[3],cost:r[4],status:r[5],views:r[6],likes:r[7],comments:r[8],shares:r[9],clicks:r[10],proof:r[11],...o,forecast:h?.plan??null,history:h?.after??null,total:h?h.after[4]:r[6],extra:h?h.after[4]-h.after[0]:null,available:h?h.permanent:r[11]==="Видео доступно"};
  };
  const all=campaigns.flatMap(c=>c.rows.map((r,i)=>unpack(c,r,i)));
  const kpi=(title,v,sub="",extra="")=>`<div class="sd-kpi ${extra}"><span>${title}</span><strong>${v}</strong><small>${sub}</small></div>`;
  const panel=(title,sub,body,extra="")=>`<section class="panel ${extra}"><div class="sd-panel-head"><div><h2>${title}</h2>${sub?`<p>${sub}</p>`:""}</div></div>${body}</section>`;
  const empty=t=>`<div class="sd-empty">${t}</div>`;
  const line=(n,v,cl="")=>`<div class="sd-legend"><span>${n}</span><strong class="${cl}">${v}</strong></div>`;
  const bar=(n,a,b,unit="")=>{
    const v=pct(a,b);
    return `<div class="sd-plan-row"><div><strong>${n}</strong><span class="${tone(v==null?null:v-100)}">${v==null?"—":num(v,1)+"%"}</span></div><div class="sd-plan-track"><i style="width:${Math.min(100,(v??0)/1.5)}%"></i><b></b></div><small>План / прогноз: ${num(b)}${unit} · Факт: ${num(a)}${unit}</small></div>`;
  };
  const chart=(series,dates,label,mark=false)=>{
    if(!series.length)return empty("Нет измеренных данных");
    const max=Math.max(1,...series.flatMap(s=>s.values)),step=max>100000?100000:max>10000?10000:max>1000?1000:10,ceiling=Math.ceil(max/step)*step;
    const x=i=>65+i*560/Math.max(1,dates.length-1),y=v=>170-v/ceiling*145;
    return `<svg class="sd-chart" viewBox="0 0 640 210" role="img" aria-label="${esc(label)}">${[0,.25,.5,.75,1].map(f=>`<line x1="65" x2="625" y1="${y(ceiling*f)}" y2="${y(ceiling*f)}" stroke="#e4e7ec"/><text x="58" y="${y(ceiling*f)+4}" text-anchor="end">${num(ceiling*f)}</text>`).join("")}${mark?`<rect x="${x(0)}" y="25" width="${x(1)-x(0)}" height="145" fill="#4265d8" opacity=".06"/>`:""}${series.map(s=>`<polyline points="${s.values.map((v,i)=>`${x(i)},${y(v)}`).join(" ")}" fill="none" stroke="${s.color||"#4265d8"}" stroke-width="2.8" ${s.dash?'stroke-dasharray="5 5"':""}/>${s.values.map((v,i)=>`<circle cx="${x(i)}" cy="${y(v)}" r="3" fill="${s.color||"#4265d8"}"><title>${esc(dates[i])}: ${num(v)}</title></circle>`).join("")}`).join("")}${dates.map((d,i)=>`<text x="${x(i)}" y="191" text-anchor="middle">${esc(d)}</text>`).join("")}</svg>`;
  };
  const gallery=(rows,video=false)=>rows.length?`<div class="sd-gallery">${rows.map(r=>`<button class="sd-media-card" data-sd-row="${r.id}"><div class="sd-media-preview ${video?"sd-video-preview":""}"><span>${video?"▶":r.platform==="Telegram"?"TG":r.placement}</span><small>${r.day}.11</small></div><div class="sd-media-text"><strong>${esc(r.name)}</strong><small>${esc(r.platform)} · ${esc(r.placement)}</small><b>${r.total!=null?num(r.total)+" просмотров":r.proof==="—"?"Ожидается размещение":esc(r.proof)}</b><small>${r.available?"Доступно сейчас":r.history?"Оплаченный период завершён":"Статус по отчёту"}</small></div></button>`).join("")}</div>`:empty("Нет размещений");
  const map=(rows)=>`<div class="sd-map" aria-label="Условная схема адресной программы"><svg viewBox="0 0 420 230" preserveAspectRatio="none"><rect width="420" height="230" fill="#eef1f4"/><path d="M-20 110 Q70 65 135 107 T245 80 T440 32" stroke="#bdcfdf" stroke-width="30" fill="none"/><path d="M110 -20 Q102 57 155 108 T180 250" stroke="#bdcfdf" stroke-width="13" fill="none"/>${Array.from({length:13},(_,i)=>`<path d="M${i*38-110} -10 L${i*38+25} 240" stroke="#fff" stroke-width="3"/><path d="M-10 ${i*25-30} L430 ${i*25-65}" stroke="#fff" stroke-width="3"/>`).join("")}</svg>${rows.filter(r=>r.pos).map(r=>`<button class="sd-map-pin ${r.status!=="Опубликовано"?"sd-pin-plan":""}" style="left:${r.pos[0]}%;top:${r.pos[1]}%" data-sd-row="${r.id}" title="${esc(r.name)}" aria-label="${esc(r.name)}">${r.placement==="Цифровой экран"?"▣":"●"}</button>`).join("")}</div><p class="sd-foot">Схема, не геокодированная карта. Точки открывают карточки носителей.</p>`;
  const draw=()=>{
    const overview=state.format==="overview",outdoor=state.format==="outdoor",video=["longVideo","shortForm"].includes(state.format),fmt=formats[state.format];
    const available=campaigns.filter(c=>(overview||c.format===state.format)&&(state.client==="all"||c.client===state.client));
    if(!available.some(c=>c.id===state.campaign))state.campaign="all";
    const chosen=available.filter(c=>state.campaign==="all"||c.id===state.campaign);
    const rows=all.filter(r=>chosen.some(c=>r.id.startsWith(c.id+"-"))&&(overview||state.platform==="all"||r.platform===state.platform)&&(overview||state.placement==="all"||r.placement===state.placement)&&(!outdoor||state.outdoor==="all"||(state.outdoor==="digital")===(r.placement==="Цифровой экран"))&&(state.period==="all"||(state.period==="early"?r.day<=24:r.day>=25))&&(state.status==="all"||r.status===state.status));
    const pub=rows.filter(r=>r.status==="Опубликовано"),tg=pub.filter(r=>r.history),yt=pub.filter(r=>["YouTube","YouTube Shorts"].includes(r.platform)&&r.views!=null),tracked=pub.filter(r=>r.clicks!=null),measured=outdoor&&state.audience?pub.filter(r=>r.ots!=null):[],played=outdoor&&state.logs?pub.filter(r=>r.plays!=null):[];
    const isTg=!overview&&state.format==="posts"&&(state.platform==="Telegram"||state.platform==="all")&&tg.length>0;
    const isYt=video&&yt.length>0;
    const total=tg.length?sum(tg,"total"):null,base=tg.length?sum(tg,"views"):null,plan=tg.length?sum(tg,"forecast"):null,extra=tg.length?sum(tg,"extra"):null,eng=tg.length?sum(tg,"likes")+sum(tg,"comments")+sum(tg,"shares"):null,planDelta=plan?pct(base,plan)-100:null;
    const cpm=base?sum(tg,"cost")*1000/base:null,ots=measured.length?sum(measured,"ots"):null,otsPlan=measured.length?sum(measured,"plan"):null,plays=played.length?sum(played,"plays"):null,playsPlan=played.length?sum(played,"playsPlan"):null;
    const cost=sum(rows,"cost");
    const kpis=[];
    let main="",second="",comparison="",media="",note="";
    if(overview){
      kpis.push(kpi("Кампании",num(chosen.length),"По выбранному рекламодателю"),kpi("Опубликовано размещений",num(pub.length),`Из ${rows.length} закупленных`),kpi("Доступный контент",num(pub.filter(r=>r.available).length),"Подтверждённая доступность"),kpi("Объём закупки",money(cost),"Согласованная стоимость"));
      const cards=Object.entries(formats).map(([key,f])=>{
        const rr=pub.filter(r=>r.format===key),tt=rr.filter(r=>r.history);
        const value=key==="posts"&&tt.length?num(sum(tt,"total")):num(rr.length);
        const unit=key==="posts"&&tt.length?"просмотров постов Telegram":key==="outdoor"?"опубликованных носителей":"опубликованных размещений";
        return `<button class="sd-format-card" data-sd-format="${key}"><span>${f.label}</span><strong>${value}</strong><small>${unit}</small><small>${rr.length} размещений · ${money(sum(rr,"cost"))}</small><b>К статистике →</b></button>`;
      }).join("");
      main=panel("Медийное присутствие","По форматам · разные виды контактов не суммируются",`<div class="sd-format-grid">${cards}</div>`);
      second=panel("Доступные размещения","Контент, который остаётся доступным после публикации",gallery(pub.filter(r=>r.available)));
      note="Сводка объединяет закупки, но не складывает просмотры, выходы и аудиторию разных форматов.";
    }else if(isTg){
      kpis.push(kpi("Просмотры публикаций",num(total),`Telegram · ${tg.length} из ${pub.length} опубликованных`, "sd-primary"),kpi("После оплаченного периода","+"+num(extra),"Дополнительные просмотры доступных постов"),kpi("Взаимодействия",num(eng),"Реакции + комментарии + пересылки · 24 ч"),kpi("Пересылки",num(sum(tg,"shares")),"За первые 24 ч"),kpi("К прогнозу просмотров",delta(planDelta),"Первые 24 ч · прогноз до закупки",tone(planDelta)),kpi("CPM",money(cpm,2),"За первые 24 ч · измеренные посты"),kpi("Доступно сейчас",num(tg.filter(r=>r.available).length),`Из ${tg.length} наблюдаемых постов`),kpi("Объём закупки",money(cost),"По выбранным заказам"));
      const snapshots=[0,1,2,3,4].map(i=>tg.reduce((n,r)=>n+r.history[i],0));
      const vals=state.metric==="growth"?snapshots.map((n,i)=>i?n-snapshots[i-1]:n):snapshots;
      main=panel("Накопление просмотров","Сумма снимков на одинаковом возрасте постов; не уникальный охват",`<div class="sd-chart-controls"><button data-sd-metric="cumulative" class="${state.metric==="cumulative"?"active":""}">Накопление</button><button data-sd-metric="growth" class="${state.metric==="growth"?"active":""}">Прирост</button></div>${chart([{values:vals}],["24 ч","3 дня","7 дней","10 дней","14 дней"],"Просмотры по возрасту размещений",true)}<p class="sd-foot">После удаления сохраняется последний доступный счётчик; новые просмотры не предполагаются. Данные разных площадок не смешиваются.</p>`);
      second=panel("Качество закупки","Прогноз фиксируется до покупки",bar("Просмотры за 24 часа",base,plan)+line("Получено сверх / ниже прогноза",`${base-plan>=0?"+":""}${num(base-plan)}`,tone(base-plan))+line("ERR за 24 часа",num(pct(eng,base),2)+"%")+line("Фактический CPM",money(cpm,2))+line("Прогнозный CPM",money(sum(tg,"cost")*1000/plan,2)));
      const ranked=[...tg].sort((a,b)=>pct(b.views,b.forecast)-pct(a.views,a.forecast));
      comparison=panel("Результативность площадок","Отклонение от прогноза за одинаковые 24 часа · не показатель продаж",`<div class="sd-compare">${ranked.map(r=>{const d=pct(r.views,r.forecast)-100;return `<div class="sd-compare-row"><button data-sd-row="${r.id}">${esc(r.name)}</button><div class="sd-diverging"><i class="${d>=0?"up":"down"}" style="width:${Math.min(50,Math.abs(d))}%"></i></div><strong class="${tone(d)}">${delta(d)}</strong><small>${money(r.cost*1000/r.views,2)} CPM</small></div>`}).join("")}</div>`);
      media=panel("Библиотека публикаций","История размещений и их текущая доступность",gallery(tg));
      note="Просмотры — счётчики Telegram, не уникальные пользователи. История после окончания оплаты — только наблюдаемые публикации.";
    }else if(video){
      kpis.push(kpi("Опубликовано видео",num(pub.length),`Из ${rows.length} закупленных`,"sd-primary"),kpi("Авторы",num(unique(pub,"name")),"По опубликованным размещениям"),kpi("Доступные видео",num(pub.filter(r=>r.available).length),"Проверенные публичные видео"),kpi("Объём закупки",money(cost),"По выбранным заказам"));
      main=panel(state.format==="shortForm"?"Библиотека коротких видео":"Библиотека интеграций","Публичные счётчики показываются для каждого ролика",gallery(pub,true));
      second=panel("Доступность медиаданных","По выбранным площадкам",line("Видео с публичными счётчиками",`${yt.length} из ${pub.length}`)+line("Без подтверждённого доступа к счётчикам",num(pub.length-yt.length))+line("Видео доступны сейчас",num(pub.filter(r=>r.available).length))+`<p class="sd-foot">Просмотры и реакции относятся ко всему видео. История, агрегаты и производные YouTube не включены до проверки прав и условий API.</p>`);
      comparison=panel("Сравнение размещений","Публичные показатели отдельных роликов · без вывода об окупаемости",yt.length?`<div class="sd-video-rows">${yt.map(r=>`<button data-sd-row="${r.id}"><span><strong>${esc(r.name)}</strong><small>${esc(r.platform)}</small></span><span>${num(r.views)}<small>просмотры видео</small></span><span>${num(r.likes)}<small>лайки</small></span><span>${num(r.comments)}<small>комментарии</small></span></button>`).join("")}</div>`:empty("Публичная медиастатистика пока недоступна"));
      note="Видео — не измеренный рекламный сегмент. Без разрешённой истории счётчиков не изображаем накопление просмотров.";
    }else if(outdoor){
      kpis.push(kpi(ots!=null?"Потенциальные контакты (OTS)":plays!=null&&state.outdoor==="digital"?"Выходы рекламы":"Опубликовано поверхностей",num(ots??(state.outdoor==="digital"?plays:null)??pub.length),ots!=null?`Модельная оценка · ${measured.length} из ${pub.length} носителей`:plays!=null&&state.outdoor==="digital"?"По логам операторов":"По статусу заказа, не проверка экспонирования","sd-primary"));
      if(ots!=null)kpis.push(kpi("К прогнозу OTS",delta(pct(ots,otsPlan)-100),"Сопоставимый период и методика",tone(ots-otsPlan)),kpi("CPM по OTS",money(sum(measured,"cost")*1000/ots,2),"Только измеренные носители"));
      if(plays!=null&&!(ots==null&&state.outdoor==="digital"))kpis.push(kpi("Выходы DOOH",num(plays),`Логи по ${played.length} экранам`));
      kpis.push(kpi("География",`${unique(pub,"district")} р-н`,pub.length?"Санкт-Петербург":"Нет опубликованных адресов"),kpi("Подтверждения получены",num(pub.filter(r=>["Фотоотчёт","Логи оператора"].includes(r.proof)).length),`Из ${pub.length} опубликованных`),kpi("Объём закупки",money(cost),"По выбранным заказам"));
      main=panel("Адресная программа","Присутствие бренда · схема расположения носителей",map(rows));
      second=panel("Исполнение и медиаплан","План и подтверждённые данные",bar("Опубликовано поверхностей",pub.length,rows.length)+(ots!=null?bar("OTS за отчётный период",ots,otsPlan):"")+(plays!=null?bar("Выходы по логам операторов",plays,playsPlan):"")+`<p class="sd-foot">${ots==null?"Аудиторных измерений нет.": "OTS — модель потенциальных контактов, не фактические просмотры."} ${plays!=null?"Выходы не равны аудитории.":""}</p>`);
      media=panel("Носители и подтверждения","Адреса, периоды и материалы операторов",`<div class="sd-gallery">${rows.map(r=>`<button class="sd-media-card" data-sd-row="${r.id}"><div class="sd-media-preview sd-out-preview"><span>${r.placement==="Цифровой экран"?"▣":"▭"}</span><small>${esc(r.placement)}</small></div><div class="sd-media-text"><strong>${esc(r.name)}</strong><small>${esc(r.district)} · ${esc(r.days)}</small><b>${esc(r.proof)}</b></div></button>`).join("")}</div>`);
      comparison=panel("Сравнение носителей",ots!=null?"Стоимость потенциального контакта · только одна методика":plays!=null?"Выходы и выполнение плана цифровых экранов":"Без медиаметрии нельзя сравнить аудиторию носителей",ots!=null?`<div class="sd-video-rows">${[...measured].sort((a,b)=>a.cost/a.ots-b.cost/b.ots).map(r=>`<button data-sd-row="${r.id}"><span><strong>${esc(r.name)}</strong><small>${esc(r.placement)}</small></span><span>${num(r.ots)}<small>OTS</small></span><span>${money(r.cost*1000/r.ots,2)}<small>CPM</small></span></button>`).join("")}</div>`:plays!=null?`<div class="sd-video-rows">${played.map(r=>`<button data-sd-row="${r.id}"><span><strong>${esc(r.name)}</strong></span><span>${num(r.plays)}<small>выходов</small></span><span class="${tone(r.plays-r.playsPlan)}">${num(pct(r.plays,r.playsPlan),1)}%<small>плана</small></span></button>`).join("")}</div>`:empty("Медиаметрия не подключена"));
      note="Фото и логи предоставлены оператором и не являются независимой верификацией. QR не используется для оценки наружной рекламы.";
    }else{
      kpis.push(kpi("Опубликовано",num(pub.length),`Из ${rows.length} закупленных`,"sd-primary"),kpi("Медиа",num(unique(pub,"name")),"По опубликованным заказам"),kpi("Объём закупки",money(cost),"По выбранным заказам"));
      main=panel("Размещения","Контроль приобретённого инвентаря",gallery(pub));
      second=panel("Медиастатистика","Счётчики недоступны",empty("Стабильный сбор публичных данных этой площадки пока не подтверждён."));
    }
    const delivery=panel("Контроль размещений","По статусам и подтверждениям",bar("Опубликовано",pub.length,rows.length)+line("Ждут публикации",num(rows.length-pub.length))+(!outdoor&&!overview?line("В срок · проверено",num(pub.filter(r=>r.proof==="В срок").length))+line("С опозданием · проверено",num(pub.filter(r=>r.proof==="С опозданием").length),"sd-negative"):""));
    const columns=[["name",outdoor?"Адрес / носитель":"Площадка"],["campaign","Кампания"],["date","Дата выхода"],["status","Статус"]];
    if(isTg)columns.push(["views","24 ч"],["total","Всего просмотров"],["extra","После оплаты"],["forecastDelta","К прогнозу"],["err","ERR"],["cpm","CPM"]);
    if(isYt)columns.push(["views","Просмотры видео"],["likes","Лайки"],["comments","Комментарии"]);
    if(outdoor){columns.push(["days","Период"],["proof","Подтверждение"]);if(state.audience)columns.push(["ots","OTS"],["otsCpm","CPM по OTS"]);if(state.logs&&state.outdoor!=="static")columns.push(["plays","Выходы"],["playRate","План выходов"]);}
    columns.push(["cost","Стоимость"]);
    const field=(r,k)=>k==="date"?r.day:k==="forecastDelta"?r.forecast?pct(r.views,r.forecast)-100:null:k==="err"?r.history&&r.views?100*(r.likes+r.comments+r.shares)/r.views:null:k==="cpm"?r.history&&r.views?r.cost*1000/r.views:null:k==="otsCpm"?r.ots?r.cost*1000/r.ots:null:k==="playRate"?r.playsPlan?pct(r.plays,r.playsPlan):null:r[k];
    const sorted=[...rows].sort((a,b)=>{const x=field(a,state.sort),y=field(b,state.sort);if(x==null)return y==null?0:1;if(y==null)return -1;return (typeof x==="number"?x-y:String(x).localeCompare(String(y),"ru"))*(state.desc?-1:1)});
    const cell=(r,k)=>{const v=field(r,k);if(k==="name")return `<strong>${esc(r.name)}</strong><small>${esc(r.platform)} · ${esc(r.placement)}</small>`;if(k==="date")return `${r.day}.11${r.status!=="Опубликовано"?" · план":""}`;if(k==="status")return `<span class="sd-status ${r.status==="Опубликовано"?"sd-done":""}">${esc(r.status)}</span>`;if(["cost","cpm","otsCpm"].includes(k))return money(v,k==="cost"?0:2);if(k==="forecastDelta")return `<span class="${tone(v)}">${delta(v)}</span>`;if(["err","playRate"].includes(k))return v==null?"—":num(v,1)+"%";return typeof v==="number"?num(v):esc(v)};
    const table=panel("Размещения",`${rows.length} строк · сортировка по столбцам · нажмите для деталей`,`<div class="sd-scroll"><table><thead><tr>${columns.map(([k,t])=>`<th><button data-sd-sort="${k}">${t}${state.sort===k?(state.desc?" ↓":" ↑"):""}</button></th>`).join("")}</tr></thead><tbody>${sorted.map(r=>`<tr data-sd-row="${r.id}" tabindex="0" role="button" aria-label="${esc(r.name)}">${columns.map(([k])=>`<td>${cell(r,k)}</td>`).join("")}</tr>`).join("")}</tbody></table>${rows.length?"":empty("Нет размещений по фильтрам")}</div><p class="sd-foot">— нет данных или измерение не предусмотрено. ${note}</p>`,"sd-table-panel");
    const detail=rows.find(r=>r.id===state.detail);
    const detailRows=detail?[["Кампания",detail.campaign],["Статус",detail.status],["Стоимость",money(detail.cost)],["Подтверждение / проверка",detail.proof],...(detail.history?[["Прогноз просмотров за 24 ч",num(detail.forecast)],["Просмотры за 24 ч",num(detail.views)],["Всего наблюдаемых просмотров",num(detail.total)],["После оплаты",num(detail.extra)],["ERR за 24 ч",num(field(detail,"err"),2)+"%"]]:detail.views!=null?[["Просмотры видео",num(detail.views)],["Лайки видео",num(detail.likes)],["Комментарии к видео",num(detail.comments)]]:[]),...(detail.format==="outdoor"?[["Период",detail.days],["Район",detail.district],...(state.audience&&detail.ots!=null?[["OTS",num(detail.ots)]]:[]),...(state.logs&&detail.plays!=null?[["Выходы по логам",num(detail.plays)]]:[])]:detail.clicks!=null?[["Переходы по ссылке",num(detail.clicks)],["CPC",detail.clicks?money(detail.cost/detail.clicks,2):"—"]]:[])]:[];
    const filter=(id,label,arr,v)=>`<div class="field"><label for="sd-${id}">${label}</label><select id="sd-${id}">${opts(arr,v)}</select></div>`;
    screen.innerHTML=`<div class="sd-root"><div class="page-header sd-heading"><div><h1>Статистика</h1><p>Медийные результаты и качество закупки</p></div><span class="sd-demo">Демонстрационные данные</span></div>
    <div class="sd-tabs">${Object.entries(labels).map(([k,v])=>`<button data-sd-format="${k}" class="${state.format===k?"active":""}">${v}</button>`).join("")}</div>
    <div class="panel sd-filters">${filter("client","Рекламодатель",[["all","Все рекламодатели"],...Array.from(new Set(campaigns.map(c=>c.client))).map(x=>[x,x])],state.client)}${filter("campaign","Кампания",[["all","Все кампании"],...available.map(c=>[c.id,c.name])],state.campaign)}${filter("period","Дата выхода / план",[["all","Все даты"],["early","21–24 ноября"],["late","25–28 ноября"]],state.period)}${!overview&&!outdoor?filter("platform","Платформа",[["all","Все платформы"],...fmt.platforms.map(p=>[p,p])],state.platform):""}${!overview?filter("placement","Формат размещения",[["all","Все форматы"],...fmt.placements.map(p=>[p,p])],state.placement):""}${filter("status","Статус",[["all","Все статусы"],["Опубликовано","Опубликовано"],["Ждет публикации","Ждет публикации"]],state.status)}</div>
    ${outdoor?`<div class="sd-out-tools"><div class="sd-chart-controls">${[["all","Все носители"],["static","OOH"],["digital","DOOH"]].map(([k,v])=>`<button data-sd-outdoor="${k}" class="${state.outdoor===k?"active":""}">${v}</button>`).join("")}</div><label><input id="sd-audience" type="checkbox" ${state.audience?"checked":""}> Пример с медиаметрией</label><label><input id="sd-logs" type="checkbox" ${state.logs?"checked":""}> Логи DOOH</label></div>`:""}
    <div class="sd-context"><span>${chosen.length} камп. · ${rows.length} размещений</span><span>${note}</span></div>
    <div class="sd-kpis">${kpis.join("")}</div>
    ${overview?main+second+delivery:`<div class="sd-grid">${main}${second}</div>${comparison}${media}${delivery}${table}`}
    ${!overview&&!outdoor&&tracked.length?`<details class="panel sd-secondary"><summary>Дополнительная статистика переходов</summary>${line("Переходы после фильтрации",num(sum(tracked,"clicks")))}${line("CPC",sum(tracked,"clicks")?money(sum(tracked,"cost")/sum(tracked,"clicks"),2):"—")}<p class="sd-foot">${tracked.length} из ${pub.length} размещений с трекингом. Не финансовая окупаемость.</p></details>`:""}
    ${detail?`<div class="sd-overlay" id="sd-overlay"><aside class="sd-drawer"><button class="secondary-button" id="sd-close">Закрыть</button><h2>${esc(detail.name)}</h2><p>${esc(detail.placement)}</p><dl>${detailRows.map(([k,v])=>`<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl><p class="sd-foot">Демонстрационные данные. ${detail.format==="outdoor"?"Фото и логи — данные оператора.":""}</p></aside></div>`:""}
    </div>`;
    screen.querySelectorAll("[data-sd-format]").forEach(b=>b.onclick=()=>{state.format=b.dataset.sdFormat;state.platform="all";state.campaign=state.placement="all";state.outdoor="all";state.metric="cumulative";state.sort="date";state.desc=false;state.detail=null;draw()});
    ["client","campaign","platform","placement","period","status"].forEach(k=>{const el=screen.querySelector("#sd-"+k);if(el)el.onchange=()=>{state[k]=el.value;state.detail=null;draw()}});
    ["audience","logs"].forEach(k=>{const el=screen.querySelector("#sd-"+k);if(el)el.onchange=()=>{state[k]=el.checked;state.detail=null;draw()}});
    screen.querySelectorAll("[data-sd-outdoor]").forEach(b=>b.onclick=()=>{state.outdoor=b.dataset.sdOutdoor;state.placement="all";state.detail=null;draw()});
    screen.querySelectorAll("[data-sd-metric]").forEach(b=>b.onclick=()=>{state.metric=b.dataset.sdMetric;draw()});
    screen.querySelectorAll("[data-sd-sort]").forEach(b=>b.onclick=()=>{const k=b.dataset.sdSort;state.desc=state.sort===k?!state.desc:k!=="date";state.sort=k;draw()});
    screen.querySelectorAll("[data-sd-row]").forEach(r=>{const open=()=>{state.detail=r.dataset.sdRow;draw()};r.onclick=open;if(r.tagName==="TR")r.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();open()}}});
    const close=screen.querySelector("#sd-close");if(close)close.onclick=()=>{state.detail=null;draw()};
    const overlay=screen.querySelector("#sd-overlay");if(overlay)overlay.onclick=e=>{if(e.target===overlay){state.detail=null;draw()}};
  };
  draw();
}
