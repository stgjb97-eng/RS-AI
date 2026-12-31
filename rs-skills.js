(()=>{const D=document,q=s=>D.querySelector(s),mk=(t,p={},...k)=>{const e=Object.assign(D.createElement(t),p);e.append(...k);return e};
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){alert('সেভ হয়নি')}};
D.head.append(mk('style',{textContent:`#rsx{position:fixed;inset:0;z-index:99999;background:#000;color:#fff;overflow:auto;padding:16px}
#rsx button,#rsx input,#rsx select{font:inherit;color:#fff;background:#17132b;border:1px solid #6d4aff;border-radius:12px;padding:10px;margin:4px 0;max-width:100%}
#rsx .row2{display:flex;gap:8px;align-items:center;justify-content:space-between}
#rsglow{position:fixed;inset:0;pointer-events:none;z-index:100000;border:3px solid;border-image:linear-gradient(135deg,var(--a),var(--b),var(--a)) 1;box-shadow:inset 0 0 18px var(--a);opacity:var(--o)}
#rsglow.flow{animation:rsh var(--s) linear infinite}#rsglow.pulse{animation:rsp var(--s) ease-in-out infinite}
@keyframes rsh{to{filter:hue-rotate(360deg)}}@keyframes rsp{50%{opacity:.15}}`}));
const glow=mk('div',{id:'rsglow'});D.body.append(glow);
let L=get('rs_rgb',{on:false,style:'flow',a:'#8b3dff',b:'#1e90ff',speed:6,o:.8});
const paint=()=>{glow.hidden=!L.on;glow.className=L.style;for(const[k,v]of[['--a',L.a],['--b',L.b],['--s',L.speed+'s'],['--o',L.o]])glow.style.setProperty(k,v)};paint();
let stop=()=>{};
const close=()=>{stop();stop=()=>{};q('#rsx')?.remove()};
const page=title=>{close();const s=mk('div',{id:'rsx'},mk('button',{textContent:'← ব্যাক',onclick:close}),mk('h2',{textContent:title}));D.body.append(s);return s};
const field=(label,el)=>mk('label',{className:'row2'},label,el);
function rgb(){const s=page('RGB লাইটিং');const bind=(label,key,el)=>{if(el.type==='checkbox')el.checked=L[key];else el.value=L[key];el.oninput=()=>{L[key]=el.type==='checkbox'?el.checked:el.value;put('rs_rgb',L);paint()};s.append(field(label,el))};
bind('চালু','on',mk('input',{type:'checkbox'}));
bind('স্টাইল','style',mk('select',{},...[['flow','রংধনু'],['pulse','পালস'],['still','স্থির']].map(([v,t])=>mk('option',{value:v,textContent:t}))));
bind('রং ১','a',mk('input',{type:'color'}));bind('রং ২','b',mk('input',{type:'color'}));
bind('চক্রের সময় (সেকেন্ড)','speed',mk('input',{type:'range',min:2,max:15}));bind('উজ্জ্বলতা','o',mk('input',{type:'range',min:.2,max:1,step:.1}))}
function reminders(){const s=page('রিমাইন্ডার'),text=mk('input',{placeholder:'কী মনে করাব?'}),at=mk('input',{type:'datetime-local'}),list=mk('div');let edit=null;
const draw=()=>{list.replaceChildren(...get('rs_rem',[]).sort((a,b)=>a.at-b.at).map(r=>mk('div',{className:'row2'},`${r.text} — ${new Date(r.at).toLocaleString('bn-BD')}${r.done?' ✓':''}`,mk('span',{},
mk('button',{textContent:'✎',onclick:()=>{edit=r.id;text.value=r.text;at.value=new Date(r.at-new Date(r.at).getTimezoneOffset()*6e4).toISOString().slice(0,16)}}),
mk('button',{textContent:'🗑',onclick:()=>{put('rs_rem',get('rs_rem',[]).filter(x=>x.id!==r.id));draw()}})))))};
s.append(mk('p',{textContent:'অ্যাপ খোলা থাকলে রিমাইন্ডার দেখাবে।'}),text,at,mk('button',{textContent:'সেভ করুন',onclick:()=>{const t=new Date(at.value).getTime();if(!text.value.trim()||!t)return alert('লেখা ও সময় দিন');
put('rs_rem',[...get('rs_rem',[]).filter(x=>x.id!==edit),{id:edit||Date.now(),text:text.value.trim(),at:t}]);edit=null;text.value=at.value='';draw()}}),list);draw()}
setInterval(()=>{const a=get('rs_rem',[]),r=a.find(x=>!x.done&&x.at<=Date.now());if(r){r.done=true;put('rs_rem',a);navigator.vibrate?.(600);alert('⏰ '+r.text)}},5000);
function recorder(){const s=page('ভয়েস রেকর্ডিং'),out=mk('audio',{controls:true}),b=mk('button',{textContent:'● রেকর্ড শুরু'});let rec,live=true;
const end=()=>{if(rec?.state==='recording')rec.stop()};stop=()=>{live=false;end()};
b.onclick=async()=>{if(rec?.state==='recording')return end();b.disabled=true;try{const m=await navigator.mediaDevices.getUserMedia({audio:true});if(!live)return m.getTracks().forEach(t=>t.stop());const c=[];rec=new MediaRecorder(m);rec.ondataavailable=e=>c.push(e.data);
rec.onstop=()=>{out.src=URL.createObjectURL(new Blob(c,{type:rec.mimeType}));m.getTracks().forEach(t=>t.stop());b.textContent='● রেকর্ড শুরু'};rec.start();b.textContent='■ থামান'}catch(e){alert('মাইক চালু হয়নি: '+e.name)}b.disabled=false};s.append(b,out)}
function nick(){const s=page('ডাকনাম'),i=mk('input',{value:get('nick','')});s.append(i,mk('button',{textContent:'সেভ',onclick:()=>{const v=i.value.trim();if(!v)return;window.rsSetNick?window.rsSetNick(v):put('nick',v);alert('সেভ হয়েছে')}}))}
const cards=[['RGB লাইটিং',rgb],['রিমাইন্ডার (সময়সহ)',reminders],['ভয়েস রেকর্ডিং',recorder],['ডাকনাম বদলান',nick]];
let from=false;
new MutationObserver(()=>{const s=q('#rsk');if(!s||s.dataset.x)return;s.dataset.x=1;from=false;s.querySelector('h2').textContent='RS AI SKILLS';
const g=mk('div',{className:'rsg'},...cards.map(([n,f])=>mk('button',{onclick:f},mk('b',{textContent:n}))));s.append(mk('h3',{textContent:'নতুন টুল'}),g);
s.addEventListener('click',e=>{const b=e.target.closest('.rsg button');if(!b||g.contains(b))return;
if(b.textContent.includes('মাইক পারমিশন')){e.stopPropagation();navigator.mediaDevices.getUserMedia({audio:true}).then(m=>{m.getTracks().forEach(t=>t.stop());alert('মাইক চালু আছে ✓')},()=>alert('ফোনের Settings থেকে মাইকের অনুমতি দিন'))}else from=true},true)}).observe(D.body,{childList:true});
const back=window.rsBack;window.rsBack=()=>{if(q('#rsx')){close();return true}if(back?.())return true;
if(from){from=false;const b=[...D.querySelectorAll('button')].find(x=>x.querySelector('b')?.textContent==='RS Skill');if(b){b.click();return true}}
if(!q('#chat.on')&&window.go){window.go('chat');return true}return false};
})();
