/* অফলাইন উত্তর + শেখা উত্তর Gmail (Drive অ্যাপ ডাটা)-এ সেভ */
(()=>{
const A=window.Android;
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
const norm=s=>String(s).normalize('NFC').toLowerCase().replace(/[?!।,.;:'"“”]/g,' ').replace(/\s+/g,' ').trim();
/* বানান আর বিভক্তির ছোট পার্থক্য বাদ; আলাদা নাম কখনো এক ধরা হয় না */
const stem=w=>{w=w.replace(/ী/g,'ি').replace(/ূ/g,'ু');const x=w.replace(/(টার|টা|টি|গুলো|ের|র)$/,'');return x.length>1?x:w};
const STOP=new Set('কী কি টা টি নাম হলো হল বলো বলুন বলতো তো একটু আমাকে জান আচ্ছা প্লিজ please rs কোনটা কোনটি'.split(' ').map(stem));
const words=s=>{const w=norm(s).split(' ').map(stem),k=w.filter(x=>x&&!STOP.has(x));return k.length?k:w};
const same=(a,b)=>a.length===b.length&&[...a].sort().join(' ')===[...b].sort().join(' ');
const BANK=(window.RS_QA||'').split('\n').filter(l=>l.includes('=')).flatMap(l=>{const i=l.indexOf('='),a=l.slice(i+1);return l.slice(0,i).split('|').map(q=>({w:words(q),a}))});
let learned=load('qa',{}),cleared=load('qaClear',0),riddle=null;
const bn=s=>String(s).replace(/\d/g,d=>'০১২৩৪৫৬৭৮৯'[d]);
function math(t){const e=t.replace(/[০-৯]/g,d=>'০১২৩৪৫৬৭৮৯'.indexOf(d)).replace(/×|x/gi,'*').replace(/÷/g,'/').replace(/কত|হয়|সমান|[=?।]/g,'').trim();
 if(!/^[\d\s+\-*\/().]+$/.test(e)||!/\d\s*[+\-*\/]\s*[\d(]/.test(e)||/\*\*|\/\//.test(e))return;
 try{const v=Function('return ('+e+')')();if(Number.isFinite(v))return 'উত্তর: '+bn(Math.round(v*1e6)/1e6)}catch(x){}}

/* টর্চ, অ্যালার্ম, ব্যাটারি, নোট */
let battery=null;navigator.getBattery?.().then(b=>battery=b);
function tool(t){
 if(/প্রিমিয়াম|ভিআইপি|vip|সাবস্ক্রিপশন|subscription|প্ল্যান কয়|কয় দিনের প্ল্যান/i.test(t)&&window.vipInfo)return window.vipInfo();
 if(/টর্চ|torch|ফ্ল্যাশ ?লাইট|flashlight/i.test(t)){const on=!/বন্ধ|নেভা|নিভা|off/i.test(t);return A?.torch?.(on)?'টর্চ '+(on?'জ্বালিয়ে':'বন্ধ করে')+' দিলাম।':'টর্চ চালাতে পারলাম না।'}
 if(/ব্যাটারি|চার্জ কত|battery/i.test(t))return battery?'ব্যাটারিতে '+bn(Math.round(battery.level*100))+'% চার্জ আছে'+(battery.charging?', চার্জ হচ্ছে।':'।'):'ব্যাটারির খবর পাচ্ছি না।';
 if(/অ্যালার্ম|এলার্ম|alarm/i.test(t)){
  const e=t.replace(/[০-৯]/g,d=>'০১২৩৪৫৬৭৮৯'.indexOf(d)),m=e.match(/(\d{1,2})(?:[:.](\d{2}))?/);
  if(!m)return 'কয়টায় অ্যালার্ম দেবো? যেমন লেখো: সকাল ৭টায় অ্যালার্ম দাও।';
  let h=+m[1],min=+(m[2]||0);
  if(/সাড়ে|সাড়ে/.test(e))min=30;
  if(h>23||min>59)return 'সময়টা ঠিক বুঝিনি।';
  if(/রাত/.test(e)){if(h===12)h=0;else if(h>=6&&h<12)h+=12}else if(/দুপুর|বিকাল|বিকেল|সন্ধ্যা|সন্ধ্যে|pm/i.test(e)&&h<12&&!(/দুপুর/.test(e)&&h>=10))h+=12;
  return A?.alarm?.(h,min)?bn(String(h).padStart(2,'0')+':'+String(min).padStart(2,'0'))+'-এ অ্যালার্ম দিলাম।':'অ্যালার্ম দিতে পারলাম না।'}
 const add=t.match(/^\s*(?:নোট (?:লেখো|করো|রাখো)|নোট:)\s*[:ঃ-]?\s*(.+)/);
 if(add){const n=load('notes',[]);n.push(add[1]);store('notes',n);return 'নোটে লিখে রাখলাম।'}
 if(/(আমার )?নোট (দেখাও|পড়ো|পড়ো|শোনাও)|^আমার নোট$/.test(t.trim()))return load('notes',[]).join('\n')||'কোনো নোট নেই।';
}
const pick=l=>l[Math.random()*l.length|0];
function answer(t){
 const u=tool(t);if(u)return u;
 if(riddle){const r=riddle;riddle=null;return 'উত্তর হলো: '+r}
 if(/ধাঁধা|dhadha/i.test(t)){const r=pick(window.RS_RIDDLES);riddle=r[1];return r[0]+' (যা মনে হয় লেখো)'}
 if(/জোক|কৌতুক|হাসির|joke/i.test(t))return pick(window.RS_JOKES);
 const m=math(t);if(m)return m;
 if(/^(এখন )?(কয়টা বাজে|সময় কত)/.test(norm(t)))return 'এখন '+new Date().toLocaleTimeString('bn-BD');
 if(/আজ(কে)? কত তারিখ|আজ কী বার|আজ কি বার/.test(norm(t)))return 'আজ '+new Date().toLocaleDateString('bn-BD',{dateStyle:'full'});
 const w=words(t),k=norm(t);
 return learned[k]?.a??BANK.find(e=>same(w,e.w))?.a??Object.entries(learned).find(([q])=>same(w,words(q)))?.[1].a}

/* অফলাইনে পাঠানো: প্রিমিয়াম সুবিধা */
const vip=()=>+(localStorage.getItem('vipuntil')||0)>Date.now()&&Date.now()-(+localStorage.getItem('vipcheck')||0)<864e5;
function reply(t,w){
 const a=!vip()?SAY:answer(t)||'এটা অফলাইনে আমার জানা নেই। নেট চালু করে জিজ্ঞেস করলে মনে রেখে দেবো।';
 w.textContent=a;w.scrollIntoView();if(cfg.voice)A?.speak?A.speak(a):speak(a)}
function offline(t){$('q').value='';$('hero').style.display='none';go('chat');document.body.classList.remove('home');bubble(t,true);reply(t,bubble('...'))}
const online=window.send;
window.send=async img=>{
 const t=$('q').value.trim();
 if(!navigator.onLine&&t&&!img&&!pend)return offline(t);
 await online(img);
 const b=$('log').lastElementChild;
 if(t&&b&&/^সমস্যা:.*(Failed to fetch|NetworkError)/.test(b.textContent))reply(t,b)};
const click=$('send').onclick;
$('send').onclick=e=>{const t=$('q').value.trim();if(!navigator.onLine&&t&&!pend)return offline(t);return click(e)};
$('q').onkeydown=e=>{if(e.key==='Enter')$('send').onclick()};
const mic=$('mic').onclick;
$('mic').onclick=e=>{if(!navigator.onLine&&A?.listen)return A.listen();return mic(e)};

/* অনলাইনের উত্তর শিখে রাখা */
const SKIP=/মেসেজ|ম্যাসেজ|মেইল|message|sms|mail|otp|পিন|পাসওয়ার্ড|password|কল |ফোন দাও|খোলো|খুলো|ওপেন|open|চালু|সময়|কয়টা|তারিখ|আজ|এখন|আবহাওয়া|দাম|খবর|ছবি|```|https?:/i;
function learn(q,a){
 if(!q||!a||q==='🎤'||q.length>100||a.length>600||words(q).length<2||SKIP.test(q)||SKIP.test(a)||/^(সমস্যা|ChatGPT এরর)/.test(a))return;
 const k=norm(q);if(learned[k]?.a===a)return;learned[k]={a,t:Date.now()};trim();later()}
function trim(){const all=Object.entries(learned).sort((a,b)=>b[1].t-a[1].t).slice(0,3000);learned=Object.fromEntries(all);store('qa',learned)}
const hook=window.onHist;
window.onHist=m=>{hook?.(m);const[q,a]=m.slice(-2);if(q?.role==='user'&&a?.role==='assistant')learn(q.content,a.content)};

/* Gmail সিঙ্ক: "চ্যাট Gmail-এ সেভ করুন" চালু থাকলে */
const DRIVE='https://www.googleapis.com/drive/v3/files',UP='https://www.googleapis.com/upload/drive/v3/files';
let token='',timer=0,running=false;
const prev=window.rsToken;
window.rsToken=(t,err)=>{prev?.(t,err);if(t){token=t;later()}};
function later(){if(!load('sync',false)||!A?.driveToken)return;clearTimeout(timer);timer=setTimeout(()=>token?sync():A.driveToken(false),4000)}
async function call(url,o={}){const r=await fetch(url,{...o,headers:{Authorization:'Bearer '+token,...o.headers}});
 if(r.status===401){A.dropToken?.(token);token=''}if(!r.ok)throw new Error(r.status);return r}
async function sync(){
 if(running||!load('sync',false))return;running=true;
 try{let id=(await(await call(DRIVE+'?spaces=appDataFolder&q='+encodeURIComponent("name='rs-qa.json'")+'&fields=files(id)')).json()).files[0]?.id;
  if(id){const far=await(await call(DRIVE+'/'+id+'?alt=media')).json().catch(()=>({}));
   cleared=Math.max(cleared,far.cleared||0);
   for(const[k,v]of Object.entries(far.qa||{}))if(!learned[k]||learned[k].t<v.t)learned[k]=v;
   for(const k in learned)if(learned[k].t<=cleared)delete learned[k];
   store('qaClear',cleared);trim()}
  else id=(await(await call(DRIVE,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:'rs-qa.json',parents:['appDataFolder']})})).json()).id;
  await call(UP+'/'+id+'?uploadType=media',{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify({qa:learned,cleared})})
 }catch(e){}
 running=false}

const del=document.createElement('button');del.textContent='অফলাইনে শেখা উত্তর মুছুন';
del.onclick=()=>{learned={};cleared=Date.now();store('qa',learned);store('qaClear',cleared);del.textContent='✓ মুছে ফেলা হয়েছে';later()};
($('set').querySelector('.card')||$('set')).append(del);
later();

/* ফ্রি ইউজার অফলাইনে ঢুকলে: লক স্ক্রিন আর ভয়েস */
const SAY='ইন্টারনেট সংযোগ নেই। ফ্রি ইউজাররা ইন্টারনেট ছাড়া অ্যাপ চালাতে পারেন না। প্রিমিয়াম নিলে ইন্টারনেট ছাড়াও RS ব্যবহার করতে পারবেন, আর অনেক সাধারণ কথার উত্তর অফলাইনেই পাবেন।';
const gate=document.createElement('div');gate.id='offgate';gate.style.cssText='position:fixed;inset:0;z-index:100;overflow:auto;display:none';
gate.innerHTML=`<div style="box-sizing:border-box;min-height:100vh;display:flex;align-items:center;justify-content:center;padding:18px;background:#040a12;text-align:center;font-family:sans-serif"><div style='width:100%;max-width:400px;box-sizing:border-box;border:2px solid transparent;border-radius:26px;padding:24px 20px;background:linear-gradient(#08101a,#08101a) padding-box,linear-gradient(90deg,#ff5252,#ff9800) border-box'><div style='width:74px;height:74px;margin:0 auto 16px;border-radius:50%;border:2px solid #ff5252;background:#3a1e24;display:flex;align-items:center;justify-content:center'><svg width=38 height=38 viewBox="0 0 24 24" fill=none stroke="#ff5252" stroke-width=2.4 stroke-linecap=round><path d="M2 8.5a15 15 0 0120 0M5.5 12.5a10 10 0 0113 0M9 16a5 5 0 016 0M12 19.5h.01M4 3l16 17"/></svg></div><h2 style='margin:0 0 10px;font-size:22px;color:#fff'>কোন ইন্টারনেট সংযোগ নেই</h2><p style='margin:0 0 18px;line-height:1.6;color:#94a3b8'>ইন্টারনেট চালু করুন। প্রিমিয়াম ছাড়া অ্যাপ ইন্টারনেট ছাড়া চলে না।</p><div style='text-align:left;border:1px solid #b8900f;border-radius:18px;background:#2a2917;padding:16px;margin-bottom:18px;line-height:1.6;color:#fff'><b style='color:#ffd54a;font-size:17px'>👑 প্রিমিয়াম নিলে ইন্টারনেট ছাড়াও চলবে</b><div style='margin-top:8px'>• ইন্টারনেট ছাড়াই RS-এর সাথে কথা বলা</div><div>• অনেক সাধারণ কথা ও প্রশ্নের উত্তর অফলাইনে</div><div>• টর্চ, অ্যালার্ম, সময়, ব্যাটারি, নোট</div><div>• প্রতি ২৪ ঘণ্টায় একবার ইন্টারনেটে যাচাই লাগবে</div><p style='margin:10px 0 0;font-size:13px;color:#94a3b8'>প্রিমিয়াম কিনতে একবার ইন্টারনেট চালু করে প্রিমিয়াম পেজে যান।</p></div><button style="display:block;width:100%;box-sizing:border-box;padding:15px;border:0;border-radius:14px;background:#00e5ff;color:#06121a;font-weight:700;font-size:16px;text-decoration:none">↻ পুনরায় চেষ্টা করুন (Retry)</button></div></div>`;
document.documentElement.append(gate);
const tell=()=>{if(A?.notice)A.notice(SAY);else if(A?.speak)A.speak(SAY);else speak(SAY)};
setTimeout(()=>{if(navigator.onLine)A?.warm?.(SAY)},5000);
function check(){
 const lock=!navigator.onLine&&!vip(),shown=gate.style.display==='block';
 gate.style.display=lock?'block':'none';
 if(lock&&!shown){window.rsStop?.();setTimeout(tell,1200)}}
gate.querySelector('button').onclick=()=>{if(navigator.onLine)location.reload();else tell()};
addEventListener('offline',check);addEventListener('online',check);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)check()});
const back=window.rsBack;window.rsBack=()=>gate.style.display==='block'?false:!!back?.();
check();
window.rsOfflineAnswer=answer;
})();
