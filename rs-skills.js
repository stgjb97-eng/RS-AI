(()=>{const D=document,q=s=>D.querySelector(s),mk=(t,p={},...k)=>{const e=Object.assign(D.createElement(t),p);e.append(...k);return e};
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){alert('সেভ হয়নি')}};
D.head.append(mk('style',{textContent:`#rsx{position:fixed;inset:0;z-index:99999;background:#000;color:#fff;overflow:auto;padding:16px}
#rsx button,#rsx input,#rsx select{font:inherit;color:#fff;background:#17132b;border:1px solid #6d4aff;border-radius:12px;padding:10px;margin:4px 0;max-width:100%}
#rsx input[type=color]{padding:2px;width:72px;height:40px;flex:none}
#rsx .row2{display:flex;gap:8px;align-items:center;justify-content:space-between}
@property --ang{syntax:'<angle>';inherits:true;initial-value:0deg}
.rgbc{position:relative!important;isolation:isolate}
body.rgbon .rgbc::after{content:'';position:absolute;inset:0;border-radius:inherit;padding:var(--w);pointer-events:none;opacity:var(--o);background:conic-gradient(from var(--ang),var(--c));-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;animation:rsa var(--s) linear infinite}
body.rgbon.still .rgbc::after{animation:none}body.rgbon.pulse .rgbc::after{animation:rsa var(--s) linear infinite,rsp 2s ease-in-out infinite}
body.rgbon.rain .rgbc::after{animation:rsa var(--s) linear infinite,rsh calc(var(--s)*2) linear infinite}
@keyframes rsa{to{--ang:360deg}}@keyframes rsh{to{filter:hue-rotate(360deg)}}@keyframes rsp{50%{opacity:.25}}
#set h3.rsrow{display:flex;justify-content:space-between;cursor:pointer;margin:10px 0;padding:18px 16px;border-radius:18px;background:#14102a;color:#fff}
#set h3.rsrow::before{content:'✦';color:#a67bff;margin-right:14px}#set h3.rsrow span{margin-left:auto}

#set .rsshut{display:none!important}`}));
const DEF={on:true,mode:'seven',fx:'spin',a:'#8b3dff',b:'#1e90ff',c:'#00e5ff',speed:5,o:.9,w:3};let L={...DEF,...get('rs_rgb2',{})};
const SEVEN='#ff1744,#ff8a00,#ffea00,#00e676,#00e5ff,#2979ff,#a020f0,#ff1744';
const paint=()=>{const b=D.body;b.classList.toggle('rgbon',!!L.on);for(const f of['still','pulse','rain'])b.classList.remove(f);if(L.fx!=='spin')b.classList.add(L.fx);else if(L.mode==='rain')b.classList.add('rain');
const c=L.mode==='one'?`${L.a},${L.a}`:L.mode==='custom'?`${L.a},${L.b},${L.c},${L.a}`:SEVEN;for(const[k,v]of[['--c',c],['--s',L.speed+'s'],['--o',L.o],['--w',L.w+'px']])b.style.setProperty(k,v)};paint();
let stop=()=>{};
const close=()=>{stop();stop=()=>{};q('#rsx')?.remove()};
const page=title=>{close();const s=mk('div',{id:'rsx'},mk('button',{textContent:'← ব্যাক',onclick:close}),mk('h2',{textContent:title}));D.body.append(s);return s};
const field=(label,el)=>mk('label',{className:'row2'},label,el);
function rgb(){const s=page('RGB লাইটিং');const bind=(label,key,el)=>{if(el.type==='checkbox')el.checked=L[key];else el.value=L[key];el.oninput=()=>{L[key]=el.type==='checkbox'?el.checked:el.value;put('rs_rgb2',L);paint()};s.append(field(label,el))};
const sel=o=>mk('select',{},...o.map(([v,t])=>mk('option',{value:v,textContent:t}))),range=(min,max,step=1)=>mk('input',{type:'range',min,max,step});
bind('চালু','on',mk('input',{type:'checkbox'}));bind('রঙের মোড','mode',sel([['seven','সাত রং'],['rain','রেইনবো'],['one','এক রং'],['custom','নিজের রং']]));
bind('ইফেক্ট','fx',sel([['spin','ঘূর্ণন'],['pulse','পালস'],['still','স্থির']]));
for(const[k,t]of[['a','রং ১ (এক রং মোডেও)'],['b','রং ২'],['c','রং ৩']])bind(t,k,mk('input',{type:'color'}));
bind('এক পাকের সময় (সেকেন্ড)','speed',range(2,15));bind('উজ্জ্বলতা','o',range(.2,1,.1));bind('বর্ডারের পুরুত্ব','w',range(1,8));
s.append(mk('button',{textContent:'ডিফল্টে ফিরুন',onclick:()=>{L={...DEF};put('rs_rgb2',L);paint();rgb()}}))}
function reminders(){const s=page('রিমাইন্ডার'),text=mk('input',{placeholder:'কী মনে করাব?'}),at=mk('input',{type:'datetime-local'}),list=mk('div');let edit=null;
const draw=()=>{list.replaceChildren(...get('rs_rem',[]).sort((a,b)=>a.at-b.at).map(r=>mk('div',{className:'row2'},`${r.text} — ${new Date(r.at).toLocaleString('bn-BD')}${r.done?' ✓':''}`,mk('span',{},
mk('button',{textContent:'✎',onclick:()=>{edit=r.id;text.value=r.text;at.value=new Date(r.at-new Date(r.at).getTimezoneOffset()*6e4).toISOString().slice(0,16)}}),
mk('button',{textContent:'⏰ ফোন অ্যালার্ম',onclick:()=>{const d=new Date(r.at),n=r.at-Date.now();if(!window.Android?.alarm)return alert('শুধু Android অ্যাপে কাজ করে');if(n<0||n>864e5)return alert('শুধু আগামী ২৪ ঘণ্টার সময় দিন');alert(Android.alarm(d.getHours(),d.getMinutes())?'ফোনে অ্যালার্ম সেটের অনুরোধ পাঠানো হয়েছে। Clock অ্যাপে দেখে নিন।':'অ্যালার্ম সেট হয়নি')}}),
mk('button',{textContent:'🗑',onclick:()=>{put('rs_rem',get('rs_rem',[]).filter(x=>x.id!==r.id));draw()}})))))};
s.append(mk('p',{textContent:'অ্যাপ বন্ধ থাকলেও বাজাতে ⏰ চাপুন। এডিট বা ডিলিট করলে ফোনের অ্যালার্ম আলাদা করে বদলাবেন।'}),text,at,mk('button',{textContent:'সেভ করুন',onclick:()=>{const t=new Date(at.value).getTime();if(!text.value.trim()||!t)return alert('লেখা ও সময় দিন');
put('rs_rem',[...get('rs_rem',[]).filter(x=>x.id!==edit),{id:edit||Date.now(),text:text.value.trim(),at:t}]);edit=null;text.value=at.value='';draw()}}),list);draw()}
setInterval(()=>{const a=get('rs_rem',[]),r=a.find(x=>!x.done&&x.at<=Date.now());if(r){r.done=true;put('rs_rem',a);navigator.vibrate?.(600);alert('⏰ '+r.text)}},5000);
const db=()=>new Promise((ok,no)=>{const r=indexedDB.open('rs_rec',1);r.onupgradeneeded=()=>r.result.createObjectStore('r',{keyPath:'id'});r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
const tx=async(mode,fn)=>{const d=await db();return new Promise((ok,no)=>{const t=d.transaction('r',mode),r=fn(t.objectStore('r'));t.oncomplete=()=>ok(r.result);t.onerror=t.onabort=()=>no(t.error)})};
function recorder(){const s=page('ভয়েস রেকর্ডিং'),b=mk('button',{textContent:'● রেকর্ড শুরু'}),list=mk('div');let rec,live=true;
const draw=async()=>{const a=await tx('readonly',o=>o.getAll());list.replaceChildren(...a.reverse().map(r=>mk('div',{},new Date(r.id).toLocaleString('bn-BD'),mk('div',{className:'row2'},mk('audio',{controls:true,src:URL.createObjectURL(r.blob)}),mk('button',{textContent:'🗑',onclick:async()=>{if(confirm('ডিলিট করবেন?')){await tx('readwrite',o=>o.delete(r.id));draw()}}})))))};
const end=()=>{if(rec?.state==='recording')rec.stop()};stop=()=>{live=false;end()};
b.onclick=async()=>{if(rec?.state==='recording')return end();b.disabled=true;try{const m=await navigator.mediaDevices.getUserMedia({audio:true});if(!live)return m.getTracks().forEach(t=>t.stop());const c=[];rec=new MediaRecorder(m);rec.ondataavailable=e=>c.push(e.data);
rec.onstop=async()=>{m.getTracks().forEach(t=>t.stop());b.textContent='● রেকর্ড শুরু';try{await tx('readwrite',o=>o.put({id:Date.now(),blob:new Blob(c,{type:rec.mimeType})}));draw()}catch(e){alert('সেভ হয়নি')}};rec.start();b.textContent='■ থামান'}catch(e){alert('মাইক চালু হয়নি: '+e.name)}b.disabled=false};s.append(b,list);draw()}
function perms(){const s=page('পারমিশন ও ফ্লোটিং অরব'),A=window.Android,btn=(t,f)=>s.append(mk('button',{textContent:t,onclick:f}),mk('br'));
btn('মাইক অনুমতি পরীক্ষা',()=>navigator.mediaDevices.getUserMedia({audio:true}).then(m=>{m.getTracks().forEach(t=>t.stop());alert('মাইক চালু আছে ✓')},()=>alert('ফোনের Settings থেকে অনুমতি দিন')));
if(!A)return s.append(mk('p',{textContent:'বাকি সুবিধা শুধু Android অ্যাপে।'}));
if(A.openA11y)btn('Accessibility সেটিংস (ফোন কন্ট্রোল)',()=>A.openA11y());
if(A.startBg){btn('ফ্লোটিং অরব ও ব্যাকগ্রাউন্ড চালু',()=>A.startBg());btn('বন্ধ করুন',()=>A.stopBg())}}
function nick(){const s=page('ডাকনাম'),i=mk('input',{value:get('nick','')});s.append(i,mk('button',{textContent:'সেভ',onclick:()=>{const v=i.value.trim();if(!v)return;window.rsSetNick?window.rsSetNick(v):put('nick',v);alert('সেভ হয়েছে')}}))}
const cards=[['RGB লাইটিং',rgb],['রিমাইন্ডার (সময়সহ)',reminders],['ভয়েস রেকর্ডিং',recorder],['ডাকনাম বদলান',nick],['পারমিশন ও ফ্লোটিং অরব',perms]];
let from=false;
new MutationObserver(()=>{const s=q('#rsk');if(!s||s.dataset.x)return;s.dataset.x=1;from=false;s.querySelector('h2').textContent='RS AI SKILLS';
const g=mk('div',{className:'rsg'},...cards.map(([n,f])=>mk('button',{onclick:f},mk('b',{textContent:n}))));s.append(mk('h3',{textContent:'নতুন টুল'}),g);
s.addEventListener('click',e=>{const b=e.target.closest('.rsg button');if(!b||g.contains(b))return;
if(b.textContent.includes('মাইক পারমিশন')){e.stopPropagation();navigator.mediaDevices.getUserMedia({audio:true}).then(m=>{m.getTracks().forEach(t=>t.stop());alert('মাইক চালু আছে ✓')},()=>alert('ফোনের Settings থেকে মাইকের অনুমতি দিন'))}else from=true},true)}).observe(D.body,{childList:true});
const back=window.rsBack;window.rsBack=()=>{if(q('#rsx')){close();return true}if(back?.())return true;
if(from){from=false;const b=[...D.querySelectorAll('button')].find(x=>x.querySelector('b')?.textContent==='RS Skill');if(b){b.click();return true}}
if(!q('#chat.on')&&window.go){window.go('chat');return true}return false};

const tag=()=>{if(!D.getElementById('rsframe')){const f=D.createElement('div');f.id='rsframe';D.body.append(f);const c=D.createElement('style');c.textContent='#rsframe.rgbc{position:fixed!important;inset:0;z-index:50;pointer-events:none}body:not(.rgbon) #rsframe{display:none}#menu .dh img{width:34px;height:34px;border-radius:50%;border:2px solid #2f6bff;object-fit:cover;margin-right:10px}#menu .dh{justify-content:flex-start}#menu .dh button{margin-left:auto!important}';D.head.append(c)}const h=D.querySelector('#menu .dh');if(h&&!h.querySelector('img')){const i=D.createElement('img');i.src='rs-ai-logo.jpg';i.alt='RS AI';h.prepend(i)}D.querySelectorAll('#rsframe,#send').forEach(e=>e.classList.add('rgbc'))};
const set=q('#set');
const rows=()=>{if(!set)return;set.querySelectorAll('h3:not(.rsrow):not(.rs-hide)').forEach(h=>{const c=h.nextElementSibling;if(!c||c.tagName==='H3')return;h.classList.add('rsrow');c.classList.add('rsshut');const a=mk('span',{textContent:'›'});h.append(a);h.onclick=()=>{a.textContent=c.classList.toggle('rsshut')?'›':'⌄'}})};
if(set){const t=set.querySelector('h2');for(const[n,f]of[['✨ লাইটিং কন্ট্রোল',rgb],['🛡 অনুমতি হাব',perms]].reverse()){const h=mk('h3',{className:'rsrow',textContent:n,onclick:f});t?t.after(h):set.prepend(h);setInterval(()=>h.style.setProperty('display','flex','important'),700)}}
setTimeout(()=>{rows();tag();setInterval(()=>{rows();tag()},700)},1000);
D.addEventListener('click',e=>{const t=e.target.closest('#rsk button')?.textContent||'';const id=t.includes('ভয়েস ও কথা')?'#rstalk':t.includes('অটো রিপ্লাই')?'#rsmsg':null;if(!id)return;
setTimeout(()=>{const x=q(id);for(let n=x;n&&n!==set;n=n.parentElement)if(n.classList.contains('rsshut')){n.previousElementSibling?.click();break}x?.scrollIntoView({block:'center'})},150)},true);
/* বাইরের অরব: RS AI বলার সময় লাল ঢেউ */
if(window.Android?.orb&&typeof speak==='function'){const old=speak;let until=0,timer;speak=t=>{until=Date.now()+Math.min(60000,String(t).length*80);clearInterval(timer);timer=setInterval(()=>{const on=Date.now()<until;Android.orb(on?.3+Math.random()*.7:0,on);if(!on)clearInterval(timer)},100);return old(t)};
const h=window.hush;if(h)window.hush=(...a)=>{until=0;return h(...a)}}
})();
