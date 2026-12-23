// Linked session examples. No file transfer, billing, moderation service or external publishing.
const briefs={},jobs={};
function briefPanel(id){
  const b=briefs[id]??={body:"",files:[],due:"",date:""};
  return `<section class="plan-box author"><strong>Бриф для авторских интеграций</strong>
    <textarea placeholder="Продукт, ключевые сообщения и ограничения" rows="3" oninput="briefs['${id}'].body=this.value">${organizationEscape(b.body)}</textarea>
    <label>Материалы <input type="file" multiple onchange="setBriefFiles('${id}',this)"></label>
    <small data-files>${organizationEscape(b.files.map(f=>f.name).join(", "))}</small>
    <div class="author-actions"><label>Сдать креатив до <input type="date" value="${b.due}" onchange="briefs['${id}'].due=this.value"></label>
    <label>Публикация <input type="date" value="${b.date}" onchange="briefs['${id}'].date=this.value"></label></div>
    <small>Применяется к неотправленным заявкам. После отправки у каждой заявки своя копия.</small></section>`;
}
function setBriefFiles(id,input){
  briefs[id].files=Array.from(input.files,f=>({name:f.name,url:URL.createObjectURL(f)}));
  input.closest(".author").querySelector("[data-files]").textContent=briefs[id].files.map(f=>f.name).join(", ");
}
function sendAuthor(id,one){
  const b=briefs[id];
  const rows=getCampaignManagement(id).placements.filter(p=>p.authored&&!p.status&&(!one||one===p.id));
  if(!b?.body.trim()||!b.due||!b.date||b.date<b.due){
    const d=organizationDialog("Проверьте бриф","Укажите требования и обе даты. Сдача материала должна быть не позже публикации.");
    d.querySelector("form").onsubmit=e=>{e.preventDefault();d.remove();renderCampaignCreatives()};d.querySelector("[type=submit]").textContent="К брифу";return;
  }
  if(rows.length)getCampaign(id).status="В работе";
  for(const p of rows){
    p.status="Согласование";p.requestId="order-"+p.id;
    const req={id:p.requestId,format:p.offer,channel:p.channelName,amount:p.price,publicationDate:b.date,publicationTime:"15:00",status:"Новая",job:p.id};
    jobs[p.id]={p,req,brief:{...b},versions:[],stage:"Заявка отправлена"};
    publisherRequests.unshift(req);
  }
  renderCampaignManagement(id);
}
function jobEvent(j,side,message){
  const topic=chatAllTopics().find(t=>t.placementId===j.p.id);
  const target=ensureTopicConversation(topic);
  if(j.versions.length)createdChatParties.add(target);
  const history=chatMessages[target]??=[];
  history.push({sequence:++chatMessageSequence,referenceId:topic.id,side,author:"Плеяда",time:new Date().toLocaleTimeString("ru-RU",{hour:"2-digit",minute:"2-digit"}),text:message,job:j.p.id});
}
function acceptJob(req){
  if(!req.job)return;
  const j=jobs[req.job];if(j.p.agreed)return;
  j.p.agreed=true;j.p.status="Согласовано";j.stage="Ожидается креатив";
  jobEvent(j,"publisher","Бронь подтверждена · креатив до "+j.brief.due);
}
function jobCard(key,side){
  const j=jobs[key];if(!j)return "";
  const pub=side==="publisher",v=j.versions.at(-1),b=j.brief;
  const button=(action,label)=>`<button type="button" class="${action==="edit"?"secondary":"primary"}-button" onclick="jobAction(this,'${key}','${side}','${action}')">${label}</button>`;
  return `<div class="author plan-box">
    <strong>${j.p.channelName} · ${j.stage}</strong>
    <details><summary>Бриф · сдача до ${b.due} · выпуск ${b.date}</summary>
    <p>${organizationEscape(b.body)}</p>${b.files.map(f=>`<a href="${f.url}" download="${organizationEscape(f.name)}">${organizationEscape(f.name)}</a>`).join(" · ")}</details>
    ${v?`<div>Версия ${j.versions.length} · ${organizationEscape(v.name)}</div>
      ${v.url?`<video controls preload="metadata" src="${v.url}"></video>`:"<small>Демо-версия без видеофайла</small>"}
      ${v.note?`<p>Правки · ${organizationEscape(v.note)}</p>`:""}`:""}
    <div class="author-actions">
    ${pub&&["Ожидается креатив","Нужны правки"].includes(j.stage)?`<label>Видеофайл<input type="file" accept="video/*"></label>${button("send","На согласование")}${button("demo","Отправить демоверсию")}`:""}
    ${!pub&&j.stage==="На согласовании"?button("approve","Утвердить")+button("edit","Запросить правки"):""}
    ${pub&&j.p.status==="Модерация"?button("moderate","Демо · модерация пройдена"):""}
    ${pub&&j.p.status==="Ждет публикации"?button("release","Демо · подтвердить выход"):""}
    </div></div>`;
}
function jobAction(el,key,side,action){
  const j=jobs[key],p=j.p;
  const refresh=()=>{
    if(screen.querySelector(".chat-compose"))renderChatsWorkspace(side);
    else if(side==="publisher")renderPublisherRequestDetail(j.req.id);
    else renderCampaignManagement(p.campaignId);
  };
  if(action==="edit"){
    const d=organizationDialog("Запросить правки",'<textarea required placeholder="Что исправить?"></textarea>');
    d.querySelector("form").onsubmit=e=>{
      e.preventDefault();const note=d.querySelector("textarea").value.trim();if(!note)return;
      j.versions.at(-1).note=note;j.stage="Нужны правки";jobEvent(j,side,j.stage+" · "+note);d.remove();refresh();
    };return;
  }
  if(action==="send"||action==="demo"){
    const file=el.closest(".author").querySelector("input").files[0];
    if(action==="send"&&!file){
      const input=el.closest(".author").querySelector("input");
      input.required=true;input.reportValidity();return;
    }
    j.versions.push(action==="demo"?{name:"Интеграция · пример"}:{name:file.name,url:URL.createObjectURL(file)});
    j.stage="На согласовании";
  }else if(action==="approve"){j.stage="Креатив утверждён";p.status="Модерация"}
  else if(action==="moderate"){p.status="Ждет публикации";j.stage="Модерация пройдена"}
  else if(action==="release"){p.status="Опубликовано";j.stage="Опубликовано"}
  jobEvent(j,side,j.stage+" · версия "+j.versions.length);refresh();
}
function authorBatch(id){
  const n=getCampaignManagement(id).placements.filter(p=>p.authored&&!p.status).length;
  return n?`<button type="button" class="primary-button" onclick="sendAuthor('${id}')">Отправить заявки по брифу · ${n}</button>`:"";
}
