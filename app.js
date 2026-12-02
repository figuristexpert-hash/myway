const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
// FAQ: конёк ездит от вопроса к вопросу
const cl=$('#cloud');
if(cl){const qs=$$('.q',cl),sk=$('#sk'),tr=$('#trail');let d='',px=0,py=0,t;
 function go(n){clearTimeout(t);cl.classList.remove('has');qs.forEach(a=>{a.classList.remove('on');a.style.marginLeft='0px'});
  const q=qs[n],x=parseFloat(q.style.left),y=parseFloat(q.style.top);
  if(n===0||!d){d='M'+x+','+y}else{d+=` Q${(px+x)/2+(n%2?6:-6)},${(py+y)/2+8} ${x},${y}`}
  tr.setAttribute('d',d);px=x;py=y;sk.style.left=x+'%';sk.style.top=`calc(${y}% + 24px)`;
  t=setTimeout(()=>{q.classList.add('on');cl.classList.add('has');if(n===qs.length-1)$('#ask').classList.add('in');{const cx=x*cl.clientWidth/100,h=q.offsetWidth*.6;let s=0;if(cx-h<8)s=8-(cx-h);else if(cx+h>cl.clientWidth-8)s=cl.clientWidth-8-(cx+h);q.style.marginLeft=s+'px'}t=setTimeout(()=>go((n+1)%qs.length),4500)},1700)}
 qs.forEach((q,i)=>q.onclick=()=>go(i));go(0)}
// Калькулятор: select с data-mul умножает, остальное складывается
$$('[data-calc]').forEach(c=>{const out=$('.sum',c);
 const f=()=>{let s=0,m=1,l=[];$$('select',c).forEach(e=>{const o=e.selectedOptions[0];if(e.dataset.mul)m*=+e.value;else s+=+e.value;l.push(o.text)});
  $$('input[type=checkbox]:checked',c).forEach(e=>{s+=+e.value;l.push(e.dataset.n)});
  const tot=s*m;out.textContent=tot.toLocaleString('ru')+' ₽';
  c.dataset.sum=document.title+': '+l.join(', ')+' — '+tot+' ₽'};
 c.addEventListener('input',f);f()});
// === НАСТРОЙКИ: впишите свои данные ===
const CFG=Object.assign({phone:'+79636095763',tg:'vladislava_Coach_bot',max:'https://max.ru/u/f9LHodD0cOItqkj8TFUKpOrq_5cI8ilYd7TCm6yH2qu0m1YJrRGIKP-sUFc',form:'',miniapp:'',email:'figuristexpert@gmail.com',worker:'https://bot-handler.figuristexpert.workers.dev',bot:'',formspree:'',giftApp:''},window.SITE||{});
const fullUrl=(u,p)=>u?(/^https?:/i.test(u)?u:p+u.replace(/^@/,'').replace(/^(https?:\/\/)?(t\.me|max\.ru)\//i,'')):'';
const tgUrl=s=>CFG.tg?fullUrl(CFG.tg,'https://t.me/'):(CFG.bot?'https://t.me/'+CFG.bot+(s?'?start='+s:''):'');
const pg=(location.pathname.split('/').pop()||'index').replace('.html','')||'index';
$$('.tel').forEach(a=>CFG.phone?a.href='tel:'+CFG.phone.replace(/[^+\d]/g,''):a.style.display='none');
$$('.mx').forEach(a=>CFG.max?(a.href=fullUrl(CFG.max,'https://max.ru/'),a.target='_blank'):a.style.display='none');
$$('.bot').forEach(a=>{const u=tgUrl(a.dataset.start||pg);u?(a.href=u,a.target='_blank'):a.style.display='none'});
$$('.cb').forEach(a=>CFG.form?(a.href=CFG.form,a.target='_blank'):a.style.display='none');
$$('header .btn.line').forEach(a=>{if(CFG.phone){a.href='tel:'+CFG.phone.replace(/[^+\d]/g,'');a.textContent=CFG.phone}});
$$('.mini').forEach(a=>{const u=CFG.miniapp||CFG.tg;u?(a.href=u,a.target='_blank'):a.style.display='none'});
async function send(f,subject,text){const v=$$('input,select,textarea',f).filter(i=>i.name!=='q').map(i=>i.value).join('; '),body=text+'\nКонтакт: '+v;
 if(CFG.worker){try{const r=await fetch(CFG.worker,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({message:subject+'\n'+body})});if(r.ok)return true}catch(e){}}
 if(CFG.formspree){try{const r=await fetch(CFG.formspree,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({subject,message:body})});if(r.ok)return true}catch(e){}}
 return subject+'\n'+body}
$$('form.req').forEach(f=>f.onsubmit=async e=>{e.preventDefault();const c=f.closest('[data-calc]'),g=$('#cert');
 let t=c?c.dataset.sum:'Заявка на созвон';if(g&&c)t+=' | Сертификат: '+$('#cn').textContent+', '+$('#cp').textContent;
 const r=await send(f,document.title,t);f.innerHTML=r===true?'<b>Заявка отправлена, скоро свяжусь ♡</b>':chooser(r)});
// Лид-магнит: файл скачивается после ввода e-mail
$$('form.lead').forEach(f=>f.onsubmit=async e=>{e.preventDefault();await send(f,'Лид: '+f.dataset.file,'Скачал гайд '+f.dataset.file);const a=document.createElement('a');a.href=f.dataset.file;a.download='';a.click();f.innerHTML='<b>Спасибо! Гайд скачивается ♡</b>'});
// Сертификат
const cp=$('#cert');
if(cp){$$('input[name=d]').forEach(r=>r.onchange=()=>cp.className='cert '+r.value);
 $('#nm').oninput=e=>$('#cn',cp).textContent=e.target.value||'Имя получателя';
 $('#pl').onchange=e=>$('#cp',cp).textContent=e.target.value;$('#pr').onclick=()=>print()}

// UX: меню, шапка при скролле, плавное появление блоков
$$('.bg').forEach(b=>{const n=b.previousElementSibling;b.onclick=()=>n.classList.toggle('open');n.onclick=()=>n.classList.remove('open')});
const hs=()=>$$('header').forEach(h=>h.classList.toggle('sc',scrollY>40));addEventListener('scroll',hs,{passive:true});hs();
if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
 $$('.card,.box,details,.pol,.feat').forEach(e=>{e.classList.add('rv');io.observe(e)})}

// Вопрос лично: форма на фото
$$('form.reqq').forEach(f=>f.onsubmit=async e=>{e.preventDefault();const r=await send(f,'Вопрос с сайта','Вопрос: '+f.q.value);f.innerHTML=r===true?'<b style="padding:6px;font-size:14px">Спасибо! Отвечу лично ♡</b>':chooser(r)});

// Сертификат в шапке: ссылка в мини-апп (если задана) или страница выбора на сайте
const gt=$('#giftTag');if(gt&&CFG.giftApp){gt.href=CFG.giftApp;gt.target='_blank'}

// Онлайн / офлайн: подсвечиваем подходящие форматы и прокручиваем к выбору
$$('.mbtn').forEach(b=>b.onclick=()=>{const was=b.classList.contains('sel');$$('.mbtn').forEach(x=>x.classList.remove('sel'));
 if(!was)b.classList.add('sel');$$('#ways ~ .cards .card').forEach(c=>c.classList.toggle('dim',!was&&c.dataset.mode!==b.dataset.mode));
 $('#ways').scrollIntoView({behavior:'smooth'})});

// Отзывы: показываем одобренные из воркера и reviews.json; поддерживаем файл (до 15 МБ) и ссылку
const rvEsc=s=>String(s||'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const rvDraw=l=>$$('.rvl').forEach(el=>{const a=l.slice(0,+el.dataset.max||99);
 el.innerHTML=a.length?a.map(r=>`<div class="box rvc"><div class="stars">${'★'.repeat(r.stars|0)}${'☆'.repeat(5-(r.stars|0))}</div><p>${rvEsc(r.text)}</p>${r.photo?`<img src="${rvEsc(r.photo)}" alt="" loading="lazy" style="max-width:100%;border-radius:12px;margin:8px 0">`:''}${r.video?`<video src="${rvEsc(r.video)}" controls playsinline preload="metadata" style="width:100%;max-height:360px;border-radius:12px;margin:8px 0;background:#000"></video>`:''}${r.link?`<a class="btn tgb" href="${rvEsc(r.link)}" target="_blank" rel="noopener" style="margin:8px 0;display:inline-block">Смотреть видео / фото</a>`:''}<b>${rvEsc(r.name)}</b></div>`).join(''):'<p class="rve">Отзывов пока нет — станьте первым ♡</p>'});
if($('.rvl'))Promise.all([
  (window.REVIEWS?Promise.resolve(window.REVIEWS):fetch('reviews.json').then(r=>r.json())).catch(()=>[]),
  CFG.worker?fetch(CFG.worker+'/reviews').then(r=>r.json()).catch(()=>[]):Promise.resolve([])
]).then(([loc,dyn])=>rvDraw([...dyn,...loc]));
$$('.stin').forEach(s=>{const h=$('input',s);$$('button',s).forEach((b,i)=>b.onclick=()=>{h.value=i+1;$$('button',s).forEach((x,k)=>x.classList.toggle('on',k<=i))})});
$$('form.rvf').forEach(f=>f.onsubmit=async e=>{e.preventDefault();
 if(!f.stars.value){alert('Поставьте оценку звёздами');return}
 const file=f.media?.files?.[0];
 if(file&&file.size>15*1024*1024){alert('Файл слишком большой (максимум 15 МБ). Пожалуйста, выберите файл поменьше или вставьте ссылку на него в поле ниже.');return}
 if(file&&CFG.worker){
  const btn=$('button[type=submit],button:not([type])',f);if(btn){btn.disabled=true;btn.textContent='Загружаем...'}
  const fd=new FormData();
  fd.append('name',f.name.value);fd.append('stars',f.stars.value);fd.append('text',f.text.value);
  if(f.link?.value)fd.append('link',f.link.value);
  fd.append('media',file);
  try{const r=await fetch(CFG.worker,{method:'POST',body:fd});if(r.ok){f.innerHTML='<b>Спасибо! Отзыв отправлен на проверку ♡</b>';return}}catch(err){}
  if(btn){btn.disabled=false;btn.textContent='Отправить на проверку'}
 }
 const r=await send(f,'Отзыв на модерацию','Отзыв: '+f.stars.value+' из 5');
 f.innerHTML=r===true?'<b>Спасибо! Отзыв появится после проверки ♡</b>':chooser(r);
});

// Было → Стало и телефон в подвале
$$('.ba-range').forEach(r=>r.oninput=()=>r.closest('.ba-wrap').querySelector('.ba-after').style.width=r.value+'%');
if(CFG.phone)$$('footer .tel').forEach(a=>a.textContent=CFG.phone);

// Куда отправить заявку, если автоприём не подключён: готовый текст уходит в Telegram, MAX или на почту
const tgName=()=>(CFG.tg||'').replace(/^(https?:\/\/)?(t\.me\/)?@?/i,'').replace(/[/?].*$/,'');
function chooser(text){const enc=encodeURIComponent(text),b=[];
 if(tgName())b.push(`<a class="btn dark" target="_blank" rel="noopener" href="https://t.me/${tgName()}?text=${enc}">Отправить в Telegram</a>`);
 if(CFG.max)b.push(`<button type="button" class="btn dark" data-max="${rvEsc(text)}">Отправить в MAX</button>`);
 b.push(`<a class="btn tgb" href="mailto:${CFG.email}?subject=${encodeURIComponent('Заявка с сайта')}&body=${enc}">Отправить на почту</a>`);
 if(CFG.phone)b.push(`<a class="btn tgb" href="tel:${CFG.phone.replace(/[^+\d]/g,'')}">Или позвонить</a>`);
 return '<b>Выберите, куда отправить заявку ♡</b><div class="chs">'+b.join('')+'</div><small>Текст уже готов, останется нажать «Отправить».</small>'}
document.addEventListener('click',e=>{const b=e.target.closest('[data-max]');if(!b)return;try{navigator.clipboard.writeText(b.dataset.max)}catch(x){}window.open(fullUrl(CFG.max,'https://max.ru/'),'_blank');b.textContent='Текст скопирован — вставьте в чат MAX'});
$$('.tgp').forEach(a=>tgName()?(a.href='https://t.me/'+tgName(),a.target='_blank'):a.style.display='none');
