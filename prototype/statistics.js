function renderAdvertiserStatistics(){
  const formats=mockData.campaignCreation.contentTypes;
  const state={format:"posts",platform:"Telegram",placement:"Пост",tracking:true,top:true};
  const own="Плеяда · данные сделки", track="Плеяда · сервер редиректов", tg="Telegram · публичные сообщения (MTProto)", yt="YouTube Data API · videos.list";
  const item=(name,value,source,method)=>({name,value,source,method});
  const groups=()=>{
    const outdoor=state.format==="outdoor", telegram=state.platform==="Telegram", youtube=["YouTube","YouTube Shorts"].includes(state.platform);
    const cost=outdoor?"40 000 ₽":"25 000 ₽";
    const sections=[];
    sections.push({title:"Закупка и исполнение",desc:"Данные самой Плеяды, не измерение аудитории.",rows:[
      item("Стоимость размещения",cost,own,"Согласованная стоимость"),
      item("Статус размещения","Опубликовано",own,"Статус сделки; не независимое доказательство выхода"),
      item("Плановое начало", "12:00",own,"Условия заказа"),
      item("Плановый срок / расписание",outdoor?"7 дней":state.format==="posts"?"24 ч":"По условиям заказа",own,"Согласованные условия"),
      item("Количество размещений","1",own,"Количество выбранных записей"),
      item("Подтверждения от паблишера","1",own,"Количество приложенных подтверждений; не независимая проверка")
    ]});
    if(telegram){
      sections.push({title:"Медиастатистика публикации",desc:"Публичные счётчики именно купленного поста; просмотры не равны уникальному охвату.",rows:[
        item("Просмотры","68 420",tg,"message.views; последний доступный снимок"),
        item("Реакции","482",tg,"message.reactions; сумма счётчиков"),
        item("Комментарии","86",tg,"message.replies; если обсуждение доступно"),
        item("Пересылки","186",tg,"message.forwards"),
        item("Взаимодействия","754","Расчёт Плеяды","Реакции + комментарии + пересылки; только при наличии всех счётчиков"),
        item("ERR","1,10%","Расчёт Плеяды","Взаимодействия / просмотры × 100%"),
        item("CPM","365,39 ₽","Расчёт Плеяды","Стоимость / просмотры × 1 000"),
        item("CPV","0,37 ₽","Расчёт Плеяды","Стоимость / просмотры"),
        item("CPE","33,16 ₽","Расчёт Плеяды","Стоимость / взаимодействия"),
        item("Динамика просмотров","По часам",tg,"Периодические снимки счётчика; разница между снимками"),
        item("Просмотры в оплаченный период","68 420",tg,"Последний снимок до окончания периода; точность зависит от интервала опроса")
      ]});
      sections.push({title:"Проверка публикации",desc:"Сопоставление публичного поста с заказом; момент изменения ограничен интервалом проверки.",rows:[
        item("Фактическое время выхода","12:03",tg,"message.date"),
        item("Отклонение от времени выхода","+3 мин","Расчёт Плеяды","Фактическое − согласованное время"),
        item("Последняя проверка доступности","На 24-м часу",tg,"Повторное получение сообщения; ошибка доступа ≠ удаление"),
        item("Текст и ссылки","Совпадают",tg,"Сравнение с согласованным текстом и URL"),
        item("Маркировка в тексте","Обнаружена",tg,"Поиск согласованного текста/идентификатора; не юридическая проверка"),
        item("Изменения публикации","0 обнаружено",tg,"Сравнение последовательных снимков"),
        ...(state.top?[item("Время в топе","≈ 60 мин",tg,"До первой следующей публикации; если топ предусмотрен заказом"),item("Просмотры в топе","12 400",tg,"Последний доступный снимок счётчика в пределах периода топа")]:[])
      ]});
    }else if(youtube){
      sections.push({title:"Публичная статистика видео",desc:state.platform==="YouTube Shorts"?"Счётчик Shorts учитывает начала и повторы воспроизведения. Это не просмотры рекламного сегмента.":"Показатели всего ролика, а не встроенной рекламы.",rows:[
        item("Просмотры видео","128 000",yt,"statistics.viewCount"),
        item("Лайки видео","3 240",yt,"statistics.likeCount; если доступен"),
        item("Комментарии к видео","186",yt,"statistics.commentCount; если доступен"),
        item("Дата публикации","02.12.2026",yt,"snippet.publishedAt"),
        item("Доступность видео","Доступно",yt,"Наличие видео в публичном ответе API"),
        item("Ссылка в описании","Обнаружена",yt,"snippet.description; если ссылка предусмотрена заказом")
      ]});
    }
    if(state.tracking){
      const clicks=outdoor?"86":"1 826", total=outdoor?"93":"1 982", invalid=outdoor?"7":"156";
      sections.push({title:"Переходы по трекинговой ссылке",desc:outdoor?"Только обращения к уникальному URL из QR. Не измеряем факт сканирования или число увидевших носитель.":"Только переходы через уникальный URL размещения. Не все взаимодействия с рекламой.",rows:[
        item("Все запросы",total,track,"Запросы к уникальному URL"),
        item("Отфильтрованные запросы",invalid,track,"Известные автоматические запросы, превью и боты по доступным признакам"),
        item("Переходы после фильтрации",clicks,track,"Все запросы − отфильтрованные; не уникальные пользователи"),
        item("Доля отфильтрованных",outdoor?"7,53%":"7,87%","Расчёт Плеяды","Отфильтрованные / все запросы × 100%"),
        item("CPC",outdoor?"465,12 ₽":"13,69 ₽","Расчёт Плеяды","Стоимость / переходы после фильтрации"),
        ...(telegram?[item("CTR по просмотрам","2,67%","Расчёт Плеяды","Переходы / публичные просмотры × 100%; одинаковый период")]:[]),
        item("Динамика переходов","По часам",track,"Время запроса на сервере"),
        item("География переходов","По IP",track,"Приблизительная IP-геолокация; неизвестные отдельно"),
        item("Устройство / ОС / браузер","По User-Agent",track,"Доступные признаки запроса; неизвестные отдельно"),
        item("Referer","Если передан",track,"HTTP-заголовок; отсутствие не означает прямой переход")
      ]});
    }
    return sections;
  };
  const paint=()=>{
    const fmt=formats[state.format], outdoor=state.format==="outdoor", telegram=state.platform==="Telegram", youtube=["YouTube","YouTube Shorts"].includes(state.platform);
    const sections=groups();
    const opts=(arr,current)=>arr.map(v=>`<option value="${v}" ${v===current?"selected":""}>${v}</option>`).join("");
    const platformNote=telegram?"Публичные счётчики доступны без прав администратора.":youtube?"Публичные поля видео доступны по API-ключу; производные метрики на базе YouTube API не включены.":outdoor?"Без внешнего измерителя и доступа к оборудованию нет данных о контактах и фактических выходах.":"Надёжный автоматический сбор публичных счётчиков без доступа владельца не подтверждён. В MVP показываем только собственные данные.";
    screen.innerHTML=`<div class="page-header"><h1>Статистика</h1><p>Доступные показатели по форматам и платформам</p></div>
      <div class="stats-workspace">
        <div class="stats-filters panel">
          <div class="field"><label for="stats-format">Формат контента</label><select id="stats-format">${Object.entries(formats).map(([k,v])=>`<option value="${k}" ${k===state.format?"selected":""}>${v.label}</option>`).join("")}</select></div>
          <div class="field"><label for="stats-platform">Платформа</label><select id="stats-platform">${opts(fmt.platforms,state.platform)}</select></div>
          <div class="field"><label for="stats-placement">Формат размещения</label><select id="stats-placement">${opts(fmt.placements,state.placement)}</select></div>
          <div class="stats-checks"><label><input type="checkbox" id="stats-tracking" ${state.tracking?"checked":""}> ${outdoor?"QR с трекинговой ссылкой":"Трекинговая ссылка предусмотрена"}</label>${telegram?`<label><input type="checkbox" id="stats-top" ${state.top?"checked":""}> В заказе предусмотрен топ</label>`:""}</div>
        </div>
        <div class="stats-note"><strong>${state.platform} · ${state.placement}</strong><span>${platformNote}</span><small>Показаны демонстрационные значения одного размещения, не реальные замеры. Источники и условия указаны для каждого показателя.</small></div>
        <div class="stats-summary"><div class="stats-kpi"><span>Стоимость размещения</span><strong>${outdoor?"40 000":"25 000"} ₽</strong></div>${telegram||youtube?`<div class="stats-kpi"><span>${telegram?"Просмотры поста":"Просмотры видео"}</span><strong>${telegram?"68 420":"128 000"}</strong></div>`:""}${state.tracking?`<div class="stats-kpi"><span>Переходы после фильтрации</span><strong>${outdoor?"86":"1 826"}</strong></div><div class="stats-kpi"><span>CPC</span><strong>${outdoor?"465,12":"13,69"} ₽</strong></div>`:""}<div class="stats-kpi"><span>Доступных показателей</span><strong>${sections.reduce((n,g)=>n+g.rows.length,0)}</strong></div></div>
        ${sections.map(g=>`<section class="stats-section panel"><header><h2>${g.title}</h2><p>${g.desc}</p></header><div class="stats-scroll"><table><thead><tr><th>Показатель</th><th>Пример</th><th>Источник</th><th>Получение / расчёт</th></tr></thead><tbody>${g.rows.map(r=>`<tr><td>${r.name}</td><td class="stats-value">${r.value}</td><td>${r.source}</td><td>${r.method}</td></tr>`).join("")}</tbody></table></div></section>`).join("")}
        <details class="stats-excluded panel"><summary>Что не измеряем в этом формате</summary><p>${telegram?"Уникальный охват, демографию зрителей, видимость и достоверную долю накрученных просмотров.":youtube?"Просмотры рекламного сегмента, удержание, демографию и уникальный охват.":"Просмотры и охват рекламы, демографию, частоту контакта, независимое подтверждение фактического выхода."} Без интеграции с рекламодателем не измеряем конверсии, продажи и lift. Не подменяем отсутствующие данные нулями.</p></details>
      </div>`;
    document.querySelector("#stats-format").onchange=e=>{state.format=e.target.value;state.platform=formats[state.format].platforms[0];state.placement=formats[state.format].placements[0];state.tracking=true;paint();};
    document.querySelector("#stats-platform").onchange=e=>{state.platform=e.target.value;paint();};
    document.querySelector("#stats-placement").onchange=e=>{state.placement=e.target.value;paint();};
    document.querySelector("#stats-tracking").onchange=e=>{state.tracking=e.target.checked;paint();};
    const top=document.querySelector("#stats-top");if(top)top.onchange=e=>{state.top=e.target.checked;paint();};
  };
  paint();
}
