(()=>{
const D=document,$=i=>D.getElementById(i),E=(t,c,x)=>{const e=D.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e};
D.head.append(E('style','',`.rsc{margin:14px 12px;padding:14px;border-radius:18px;background:#ffffff10;border:1px solid #ffffff30;backdrop-filter:blur(12px);color:#fff}
.rsc button,.rsc input{display:block;width:100%;box-sizing:border-box;margin-top:10px;padding:13px;border-radius:14px;border:1px solid #4cc9ff60;background:#ffffff12;color:#fff;font:inherit;text-align:left}
#rsk{position:fixed;inset:0;z-index:9998;background:#090b14;overflow:auto;padding:30px 4px}
#rsorb{position:fixed;right:14px;bottom:170px;width:76px;height:76px;border-radius:50%;z-index:9999;touch-action:none;display:flex;gap:3px;align-items:center;justify-content:center;--c:#19d3ff;background:radial-gradient(circle at 30% 30%,#fff,var(--c) 35%,#05102a);box-shadow:0 0 18px var(--c)}
#rsorb.ai{--c:#ff1f4b}#rsorb b{width:4px;height:6px;border-radius:2px;background:#fff}#rsorb s{position:absolute;inset:-7px;border:2px solid var(--c);border-radius:50%;opacity:.5}`));

/* ভাসমান বল (অ্যাপের ভেতরে) */
const o=E('div');o.id='rsorb';const ring=E('s');o.append(ring);for(let i=0;i<7;i++)o.append(E('b'));D.body.append(o);
let p,moved;o.onpointerdown=e=>{o.setPointerCapture(e.pointerId);p=[e.clientX-o.offsetLeft,e.clientY-o.offsetTop,e.clientX,e.clientY];moved=false};
o.onpointermove=e=>{if(!p)return;if(Math.hypot(e.clientX-p[2],e.clientY-p[3])>6)moved=true;if(moved){o.style.left=Math.max(0,Math.min(innerWidth-76,e.clientX-p[0]))+'px';o.style.top=Math.max(0,Math.min(innerHeight-76,e.clientY-p[1]))+'px';o.style.right=o.style.bottom='auto'}};
o.onpointerup=()=>{p=null;if(!moved)$('mic')?.click()};
(function loop(){const g=$('globe'),m=g&&g.style.transform.match(/scale\(([\d.]+)/),v=m?Math.max(0,(m[1]-1)*5):0;
o.classList.toggle('ai',$('mic')?.className==='talk');o.querySelectorAll('b').forEach((b,i)=>b.style.height=6+v*34*(1-Math.abs(i-3)/5)+'px');ring.style.transform=`scale(${1+v*.35})`;requestAnimationFrame(loop)})();

/* RS Skill */
const svg=d=>`<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
const tap=id=>()=>$(id)?.click(),toSet=sel=>()=>{window.go('set');D.querySelector(sel)?.scrollIntoView({behavior:'smooth',block:'center'})};
const A=window.Android;
/* [নাম, বিবরণ, আইকন, কাজ, প্রিমিয়াম] */
const F=[
['লাইভ ভয়েস','মুখে কথা বলুন','M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5 11a7 7 0 0 0 14 0M12 18v3',()=>{window.go('chat');$('mic').click()}],
['মাইক পারমিশন','মাইক চালু করুন','M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM9 12l2 2 4-4',tap('perm')],
['Gemini Key','API কী সেট করুন','M15 9a5 5 0 1 0-4 4.9L4 21h4v-3h3v-3l2-2',tap('openkey')],
['ভয়েস ও কথা','ডাকার ধরন, পড়ে শোনানো','M4 10v4M8 7v10M12 4v16M16 7v10M20 10v4',toSet('#rstalk')],
['স্মৃতি','কথা মনে রাখা','M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10c1 1 1 2 1 2h6s0-1 1-2a6 6 0 0 0-4-10z',tap('mem2'),1],
['ভবিষ্যৎ কাজ','রিমাইন্ডার','M12 7v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z',()=>window.go('tasks'),1],
['স্মার্ট স্কিল','স্মার্ট টুলস','M13 3L5 13h6l-1 8 8-11h-6z',()=>window.go('tools'),1],
['স্ক্যান','ছবি দিয়ে প্রশ্ন','M4 8V5h3M17 5h3v3M20 16v3h-3M7 19H4v-3M8 12h8',tap('scan'),1]];
if(A?.openA11y)F.push(['ফোন কন্ট্রোল','অ্যাপ ও স্ক্রিন চালানো','M7 3h10v18H7zM11 18h2',()=>A.openA11y(),1]);
if(A?.getReply)F.push(['অটো রিপ্লাই','মেসেজের উত্তর','M4 5h16v11H9l-5 4z',toSet('#rsmsg'),1]);
function skills(){$('rsk')?.remove();const s=E('div');s.id='rsk';
 const head=E('div','rsh'),x=E('button','','← ব্যাক');x.onclick=()=>s.remove();head.append(x,E('h2','','RS Skill'));s.append(head);
 for(const [title,pro] of [['ফ্রি ফিচার',0],['প্রিমিয়াম ফিচার',1]]){const g=E('div','rsg');s.append(E('h3',pro?'pro':'',title),g);
  F.filter(f=>!!f[4]===!!pro).forEach(([n,d,i,run])=>{const b=E('button',pro?'pro':'');b.innerHTML=svg(i);b.append(E('b','',n),E('small','',d));
   if(pro)b.append(E('em','',window.rsVipActive?.()?'Premium':'Locked'));
   b.onclick=()=>{const open=()=>{s.remove();run()};if(!pro)return open();s.remove();window.rsRequire?.(()=>run())};g.append(b)})}
 D.body.append(s)}
const back=window.rsBack;window.rsBack=()=>$('rsk')?($('rsk').remove(),true):!!back?.();

/* সেটিংস: প্রোফাইল, অটো সেভ, সার্চ */
const set=$('set'),h2=set.querySelector('h2');
const read=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}};
const pill=E('div');pill.id='rssave';pill.setAttribute('role','status');D.body.append(pill);
let hide;const status=(t,keep)=>{pill.textContent=t;pill.classList.add('on');clearTimeout(hide);if(!keep)hide=setTimeout(()=>pill.classList.remove('on'),1600)};
const write=(k,v)=>{try{const s=JSON.stringify(v);localStorage.setItem(k,s);return localStorage.getItem(k)===s}catch(e){return false}};
let timer,job;const flush=()=>{if(!job)return;clearTimeout(timer);const ok=job();job=null;status(ok?'Saved':'সেভ হয়নি',!ok)};
const later=fn=>{if(job&&job.key!==fn.key)flush();job=fn;status('Saving…',true);clearTimeout(timer);timer=setTimeout(flush,600)};
addEventListener('pagehide',flush);D.addEventListener('visibilitychange',()=>{if(D.hidden)flush()});

const P=read('rs_profile',{}),card=E('div','card rsp');
const img=E('img');img.alt='প্রোফাইল ছবি';img.src=P.photo||'rs-ai-logo.jpg';
const pick=E('label','rsav'),f=E('input');f.type='file';f.accept='image/*';f.hidden=true;pick.append(img,E('span','','ছবি বদলান'),f);
f.onchange=()=>{const file=f.files[0];if(!file)return;status('Saving…',true);const i=new Image();i.onload=()=>{const c=E('canvas');c.width=c.height=256;const m=Math.min(i.width,i.height);
 c.getContext('2d').drawImage(i,(i.width-m)/2,(i.height-m)/2,m,m,0,0,256,256);const photo=c.toDataURL('image/jpeg',.85),ok=write('rs_profile',{...P,photo});
 if(ok){P.photo=photo;img.src=photo}status(ok?'Saved':'সেভ হয়নি',!ok);URL.revokeObjectURL(i.src)};i.onerror=()=>status('ছবিটি খোলা গেল না');i.src=URL.createObjectURL(file)};
const nm=E('input');nm.placeholder='আপনার নাম';nm.setAttribute('aria-label','আপনার নাম');nm.value=read('nick','')||P.name||'';
nm.oninput=()=>{const job_=()=>{const v=nm.value.trim();if(!v)return true;P.name=v;window.rsSetNick?.(v);return write('rs_profile',P)&&read('nick','')===v};job_.key='name';later(job_)};
const plan=E('small','rsplan');const showPlan=()=>{plan.textContent=window.rsVipActive?.()?'প্রিমিয়াম সদস্য':'ফ্রি প্ল্যান'};
const who=E('div','rswho');who.append(nm,plan);card.append(pick,who);

const sk=E('button','rsopen');sk.innerHTML=svg('M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z')+'<span><b>RS Skill</b><small>সব স্মার্ট ফিচার</small></span>';sk.onclick=skills;
const find=E('input','rsfind');find.type='search';find.placeholder='সেটিংস খুঁজুন';find.setAttribute('aria-label','সেটিংস খুঁজুন');
find.oninput=()=>{const q=find.value.trim().toLowerCase();set.querySelectorAll(':scope>h3').forEach(h=>{const c=h.nextElementSibling,hit=!q||(h.textContent+c.textContent).toLowerCase().includes(q);h.style.display=c.style.display=hit?'':'none'})};
h2.after(card,sk,find);
set.querySelectorAll(':scope>h3').forEach(h=>{if(h.textContent==='কথা')h.nextElementSibling.id='rstalk';if(h.textContent==='মেসেজ')h.nextElementSibling.id='rsmsg'});

/* অ্যাপ সাজান: অটো সেভ (সেভ বাটন আর লাগে না) */
const style=()=>{cfg.name=$('s_name').value.trim()||'RS AI';cfg.sys=$('s_sys').value;cfg.color=$('s_color').value;
 $('nm').textContent=cfg.name;D.documentElement.style.setProperty('--blue',cfg.color);return write('cfg',cfg)};style.key='cfg';
['s_name','s_sys','s_color'].forEach(id=>$(id).addEventListener('input',()=>later(style)));
$('save').style.display='none';

/* ডান পাশের উল্লম্ব গ্লাস বার: উপর-নিচে টানা যায় */
const rail=$('modes');
if(rail){let y0=null,top0,drag=false;
 const move=t=>{rail.style.setProperty('--y',Math.max(70,Math.min(innerHeight-rail.offsetHeight-170,t))+'px')};
 rail.addEventListener('pointerdown',e=>{if(!set.classList.contains('on'))return;y0=e.clientY;top0=rail.getBoundingClientRect().top;drag=false});
 addEventListener('pointermove',e=>{if(y0===null)return;if(Math.abs(e.clientY-y0)>6)drag=true;if(drag)move(top0+e.clientY-y0)});
 const end=()=>{if(y0===null)return;y0=null;if(drag)write('rs_rail',rail.getBoundingClientRect().top)};
 addEventListener('pointerup',end);addEventListener('pointercancel',end);
 rail.addEventListener('click',e=>{if(drag){e.stopPropagation();e.preventDefault();drag=false}},true);
 new MutationObserver(()=>{if(set.classList.contains('on')){const t=read('rs_rail',null);requestAnimationFrame(()=>{if(t!==null)move(t)});showPlan()}else flush()}).observe(set,{attributes:true,attributeFilter:['class']})}
showPlan();

D.head.append(E('style','',`
#set.on{padding-right:66px!important}
#set h2{font-size:24px;margin:6px 0 14px}
#set h3{font-size:13px;color:#9aa3bd;margin:20px 4px 8px}
#set .card{background:#ffffff0d!important;border:1px solid #ffffff1f!important;border-radius:18px!important;backdrop-filter:blur(14px);overflow:hidden}
#set .card button{transition:background .18s,transform .12s}#set .card button:active,.rsopen:active,#rsk button:active{transform:scale(.98)}
#set .rsp{display:flex;gap:14px;align-items:center;padding:14px}
#set .rsp>.rsav{display:block;flex:none;width:72px;margin:0;padding:0;border:0;background:none;text-align:center;font-size:11px;color:#8fd6ff;cursor:pointer}.rsav span{display:block}.rsav img{display:block;width:68px;height:68px;border-radius:50%;object-fit:cover;border:2px solid var(--blue);margin:0 auto 4px}
.rswho{flex:1;min-width:0}#set .rswho input{box-sizing:border-box;width:100%;font-size:18px;font-weight:700;background:#0000;border:0;border-bottom:1px solid #ffffff30;border-radius:0;padding:6px 0}.rsplan{display:block;margin-top:6px;color:#e3c477}
.rsopen{display:flex;gap:14px;align-items:center;width:100%;margin:12px 0;padding:16px;text-align:left;color:#fff;border-radius:18px;border:1px solid #4cc9ff55;background:linear-gradient(120deg,#1fb6ff30,#a63cff30)}.rsopen small{display:block;color:#b9c2dc;font-size:12px}
#set .rsfind{box-sizing:border-box;width:100%;background:#ffffff0d;border:1px solid #ffffff1f;border-radius:14px}
body:has(#set.on) #modes{position:fixed!important;right:6px;left:auto!important;top:var(--y,24vh);bottom:auto!important;width:52px;display:flex!important;flex-direction:column!important;gap:6px;padding:14px 4px!important;margin:0!important;overflow:visible!important;z-index:4;touch-action:none;cursor:grab;border-radius:28px;border:1px solid #ffffff38;background:linear-gradient(160deg,#ffffff22,#ffffff08)!important;backdrop-filter:blur(16px) saturate(160%);-webkit-backdrop-filter:blur(16px) saturate(160%);box-shadow:inset 0 1px 0 #ffffff45,0 8px 24px #0007;transition:top .12s ease-out}
body:has(#set.on) #modes button{flex:none!important;width:44px!important;min-width:0!important;height:44px;margin:0!important;padding:0!important;font-size:11px!important;border-radius:50%!important}
body:has(#set.on) #rsorb{right:6px;bottom:calc(var(--navh,90px) + 10px);width:52px;height:52px}
#rssave{position:fixed;top:calc(env(safe-area-inset-top,0px) + 74px);left:50%;transform:translateX(-50%);z-index:55;padding:6px 16px;border-radius:20px;background:#171b2eee;border:1px solid #ffffff30;color:#fff;font-size:13px;opacity:0;pointer-events:none;transition:opacity .2s}#rssave.on{opacity:1}
#rsk{position:fixed;inset:0;z-index:50;overflow:auto;padding:calc(env(safe-area-inset-top,0px) + 14px) 14px 40px;color:#fff;background:radial-gradient(circle at 90% 0,#a63cff33,#0000 45%),#090b14}
.rsh{display:flex;gap:14px;align-items:center}.rsh h2{margin:0}#rsk h3{font-size:14px;margin:22px 2px 10px;color:#8fd6ff}#rsk h3.pro{color:#e3c477}
.rsg{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.rsg button{display:flex;flex-direction:column;align-items:flex-start;gap:5px;text-align:left;padding:14px;color:#8fd6ff;border-radius:18px;background:#ffffff0d;border:1px solid #ffffff1f}
.rsg button.pro{color:#e3c477;border-color:#e3c47750}.rsg b{color:#fff}.rsg small{color:#a9aec4;font-size:12px}.rsg em{font-size:11px;font-style:normal;border:1px solid currentColor;border-radius:10px;padding:1px 8px}
@media(prefers-reduced-motion:reduce){#modes,#set button,#rssave{transition:none!important}}`));

/* অ্যাপের বাইরের ভাসমান বল */
if(window.Android?.orbToggle){const b=E('button','','🔵 বাইরের ভাসমান বল চালু / বন্ধ');b.onclick=()=>{const r=Android.orbToggle();alert(r==='perm'?'"Display over other apps" অনুমতি দিন, তারপর ফিরে এসে আবার চাপুন।':r==='on'?'ভাসমান বল চালু হয়েছে।':'ভাসমান বল বন্ধ হয়েছে।')};b.className='rsopen';find.before(b);
let mic=0,last=0;const buf=new Float32Array(512),rms=a=>Math.sqrt(a.reduce((s,x)=>s+x*x,0)/a.length);
const push=()=>{const ai=$('mic')?.className==='talk';let v=mic;if(ai&&window.outAn){outAn.getFloatTimeDomainData(buf);v=rms(buf)}Android.orb(Math.min(1,v*7),ai);mic*=.5;last=Date.now()};
const gate=window.voiceGate;if(gate)window.voiceGate=(f,send)=>{mic=rms(f);if(Date.now()-last>80)push();return gate(f,send)};
setInterval(()=>{if(Date.now()-last>400)push()},500)}
/* পুরোপুরি বন্ধ */
window.rsQuit=()=>{window.rsStop?.();o.remove();const u=new SpeechSynthesisUtterance('ভাই যান, আমি এখন বন্ধ হয়ে যাচ্ছি।');u.lang='bn-BD';if(!window.Android)try{speechSynthesis.speak(u)}catch(e){}
window.Android?.speak?.(u.text);setTimeout(()=>window.Android?.quitApp?window.Android.quitApp():window.close(),3500)};
})();
;
// RS AI UI ধাপ ১: ভয়েস মোড সেটিংসে, গ্লোব বাদ, বল অন/অফ, স্পষ্ট সুইচ, ছোট এরর
(()=>{
const D=document,MODES=['সহকারী','সঙ্গী','শান্ত','উৎসাহ','কল'];
const E=(t,c,x)=>{const e=D.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e};
D.head.append(E('style','',`
#globe,#planet,#modes{display:none!important}
#rsorb{display:none!important}
#rsui{margin:12px 0;padding:14px;border-radius:20px;background:#ffffff0d;border:1px solid #4cc9ff55;box-shadow:0 0 16px #4cc9ff22;backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);color:#fff}
#rsui h4{margin:0 0 8px;font-size:14px;color:#9fdcff}
#rsui button{display:flex;justify-content:space-between;width:100%;min-height:48px;align-items:center;margin-top:8px;padding:0 16px;border-radius:14px;border:1px solid #ffffff26;background:#ffffff0a;color:#fff;font:inherit;transition:.2s}
#rsui button:active{transform:scale(.97)}
#rsui button.sel{border-color:#4cc9ff;background:#2f6bff55}
#rsui button.sel::after{content:'✓'}
html body #set input[type=checkbox]{appearance:none!important;-webkit-appearance:none!important;position:relative;flex:none;width:52px!important;height:30px!important;margin:0;padding:0!important;border-radius:20px!important;border:2px solid #8a90a6!important;background:#2a2e3d!important;transition:.2s}
html body #set input[type=checkbox]::after{content:''!important;position:absolute;top:3px!important;left:3px!important;width:20px!important;height:20px!important;border-radius:50%;background:#c4c8d6!important;transition:.2s}
html body #set input[type=checkbox]:checked{background:#12a150!important;border-color:#3ee08a!important}
html body #set input[type=checkbox]:checked::after{left:25px!important;background:#fff!important}
#set.on{padding-right:14px!important}.rs-hide{display:none!important}
html.rs-amoled,html.rs-amoled body{--bg:#000;--card:#000;background:#000!important}
html.rs-amoled :is(header,nav,#set,#chat,main,.card,#rsk,#rsui,.tiles>button){background:#000!important}
html.rs-light{filter:invert(1) hue-rotate(180deg);background:#090b14}
html.rs-light body{background:#090b14!important}
html.rs-light :is(img,video,canvas,#rsorb){filter:invert(1) hue-rotate(180deg)}
.rs-err summary{color:#ff8a8a;min-height:32px}.rs-err div{font-size:11px;opacity:.7;word-break:break-all}`));

let theme='dark';try{theme=localStorage.getItem('rstheme')||theme}catch(e){}
const applyTheme=()=>['amoled','light'].forEach(t=>D.documentElement.classList.toggle('rs-'+t,theme===t));applyTheme();

// আসল মোড বাটন (লুকানো থাকলেও click() কাজ করে)
const orig=n=>[...D.querySelectorAll('#modes button')].find(b=>b.textContent.trim()===n);
const box=E('div');box.id='rsui';box.append(E('h4','','ভয়েস মোড (v3)'));
const btns=MODES.map(n=>{const b=E('button','',n);b.type='button';b.onclick=()=>{orig(n)?.click();sync()};box.append(b);return b});
box.append(E('h4','','থিম'));
const themes=[['dark','ডার্ক'],['amoled','AMOLED'],['light','লাইট']].map(([k,n])=>{const b=E('button','',n);b.type='button';b.onclick=()=>{theme=k;try{localStorage.setItem('rstheme',k)}catch(e){}applyTheme();sync()};box.append(b);return[k,b]});
function sync(){themes.forEach(([k,b])=>b.classList.toggle('sel',k===theme));btns.forEach((b,i)=>b.classList.toggle('sel',!!orig(MODES[i])?.classList.contains('sel')));}

function tidy(){
 const set=D.getElementById('set');if(!set)return;
 if(!box.isConnected){const h=set.querySelector('h3');h?h.before(box):set.append(box);sync()}
 // পুরোনো অনুভূমিক/খাড়া মোড বার লুকানো
 D.querySelectorAll('button').forEach(b=>{if(b.textContent.trim()!=='কল'||box.contains(b))return;
  const p=b.parentElement,t=[...p.children].map(c=>c.textContent.trim());
  if(MODES.every(m=>t.includes(m)))p.style.setProperty('display','none','important')});
 // "অ্যাপ সাজান" লুকানো, "চ্যাট মুছুন" রেখে দেওয়া
 set.querySelectorAll('h3').forEach(h=>{const c=h.nextElementSibling;
  if(h.textContent.trim()!=='অ্যাপ সাজান'||!c||h.classList.contains('rs-hide'))return;
  const del=[...c.querySelectorAll('button')].find(b=>/মুছ/.test(b.textContent));
  if(del){const k=E('div','card');k.append(del);c.after(k)}
  h.classList.add('rs-hide');c.classList.add('rs-hide')});
 // RS Skill-এ থাকা ফ্রি ফিচারের ডুপ্লিকেট লুকানো
 ['perm','openkey'].forEach(id=>D.getElementById(id)?.classList.add('rs-hide'));
 // লম্বা এরর ছোট করা; বিস্তারিত ট্যাপ করলে ও console-এ
 set.querySelectorAll('*').forEach(e=>{const t=e.textContent;
  if(e.children.length||t.length<90||e.closest('.rs-err')||!/সেভ হয়নি:|https?:\/\//.test(t))return;
  console.warn('RS diagnostic:',t);
  const d=E('details','rs-err');d.append(E('summary','',/Drive/.test(t)?'Gmail সেভ: সংযুক্ত নয় (Drive API বন্ধ)':'সংযোগে সমস্যা (বিস্তারিত)'),E('div','',t));
  e.textContent='';e.append(d)});
}
tidy();setInterval(tidy,800);
})();
