/* RS AI: Skills Hub + extra settings. Add-on only; VIP, payment and login code is not changed. */
(()=>{
const q1=i=>document.getElementById(i);
const P=Object.assign({enter:true,size:16,motion:false,rate:1.1,len:'normal',beep:false,vib:false,mem:true,skills:{}},load('rshub',{}));
const save=()=>store('rshub',P);
const vip=()=>!!window.rsVipActive?.();
const SKILLS=[
 ['tr','অনুবাদক','বাংলা ও ইংরেজির মধ্যে অনুবাদ','When asked to translate, give an accurate, natural translation between Bangla and English.'],
 ['st','পড়ার সহায়ক','ধাপে ধাপে বুঝিয়ে দেয়','For study questions, explain step by step with one short example.'],
 ['wr','লেখার সহায়ক','মেসেজ, মেইল, ক্যাপশন','For writing requests, give a polished ready-to-send draft.'],
 ['cd','কোডিং সহায়ক','কোড লেখা ও ভুল ঠিক করা','For code requests, give complete runnable code and name the cause of any bug.']];
const icon=d=>`<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
const css=document.createElement('style');css.textContent=`
body #menu{background:rgba(15,17,24,.82);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);transition:transform .28s cubic-bezier(.2,.8,.2,1)}
body #menu .hn{display:flex;gap:12px;align-items:center}
#rsHub{position:fixed;inset:0;z-index:6;background:#0b0d14;color:#eef;overflow:auto;padding:calc(14px + env(safe-area-inset-top)) 14px 24px;display:none}
#rsHub.on{display:block}
#rsHub .top,#rsHub .r{display:flex;justify-content:space-between;align-items:center;gap:10px}
#rsHub .box{max-width:560px;margin:12px auto;background:rgba(255,255,255,.05);border:1px solid #2a3043;border-radius:14px;padding:4px 14px}
#rsHub .r{padding:11px 0;border-bottom:1px solid #232838}#rsHub .r:last-child{border:0}
#rsHub small{display:block;color:#98a0b8}
#rsHub button{width:auto;margin:0;padding:8px 14px;border-radius:10px;border:1px solid #38405a;background:#171b28;color:#eef}
#rsHub button[aria-pressed=true]{background:#2f6bff;border-color:#2f6bff}
.ok{color:#3ddc84}.bad{color:#ff6b6b}
body.calm *{animation:none!important;transition:none!important}`;
document.head.append(css);

/* Skills Hub */
const hub=document.createElement('div');hub.id='rsHub';
hub.innerHTML=`<div class="box r"><b>Skills Hub</b><button data-a="close">বন্ধ</button></div>
<div class="box">${[['net','ইন্টারনেট'],['key','Gemini API Key'],['mic','মাইক্রোফোন']].map(([i,n])=>`<div class="r"><span>${n}<small id="h_${i}"></small></span><button data-a="${i}">${i==='net'?'আবার দেখো':i==='key'?'পরীক্ষা / সেট':'অনুমতি দিন'}</button></div>`).join('')}</div>
<div class="box"><div class="r"><span>ভয়েস কন্ট্রোল</span><span><button data-a="talk">মাইক চালু/বন্ধ</button> <button data-a="hush">পড়া থামাও</button></span></div></div>
<div class="box">${SKILLS.map(([i,n,d])=>`<div class="r"><span>${n}<small>${d}</small></span><button data-sk="${i}"></button></div>`).join('')}</div>`;
document.body.append(hub);
const set=(i,t,ok)=>{const e=q1('h_'+i);e.textContent=t;e.className=ok?'ok':'bad'};
function draw(){hub.querySelectorAll('[data-sk]').forEach(b=>{const on=vip()&&!!P.skills[b.dataset.s];b.textContent=on?'চালু':'বন্ধ';b.setAttribute('aria-pressed',on)})}
const net=()=>set('net',navigator.onLine?'সংযুক্ত':'ইন্টারনেট নেই',navigator.onLine);
async function key(test){
 if(!gkey)return set('key','Key সেট করা নেই',false);
 if(!test)return set('key','সেভ আছে, যাচাই করতে চাপুন',true);
 set('key','যাচাই হচ্ছে…',true);
 try{const r=await fetch('https://generativelanguage.googleapis.com/v1beta/models?pageSize=1',{headers:{'x-goog-api-key':gkey}});set('key',r.ok?'সংযোগ ঠিক আছে':'Key কাজ করছে না ('+r.status+')',r.ok)}catch(e){set('key','যাচাই করা যায়নি, ইন্টারনেট দেখুন',false)}}
async function mic(ask){
 try{if(ask){(await navigator.mediaDevices.getUserMedia({audio:true})).getTracks().forEach(t=>t.stop());return set('mic','অনুমতি আছে',true)}
  const s=(await navigator.permissions.query({name:'microphone'})).state;set('mic',s==='granted'?'অনুমতি আছে':'অনুমতি দেওয়া হয়নি',s==='granted')}
 catch(e){set('mic',ask?'অনুমতি মেলেনি':'অবস্থা জানতে চাপুন',false)}}
function open(){q1('menu').classList.remove('on');draw();net();key();mic();hub.classList.add('on')}
addEventListener('online',net);addEventListener('offline',net);
hub.onclick=e=>{const b=e.target.closest('button');if(!b)return;const a=b.dataset.a,s=b.dataset.sk;
 if(s){if(!vip()){hub.classList.remove('on');window.rsNeed?.();return}P.skills[s]=!P.skills[s];save();draw()}
 if(a==='close')hub.classList.remove('on');
 if(a==='net')net();
 if(a==='key'){if(gkey)key(true);else{hub.classList.remove('on');q1('key').classList.add('on')}}
 if(a==='mic')mic(true);
 if(a==='talk'){hub.classList.remove('on');go('chat');q1('mic').click()}
 if(a==='hush')hush()};

/* Side menu */
const gear=q1('gear');
[['হোম','M3 11l9-8 9 8M5 10v10h14V10',()=>go('chat')],
 ['Skills Hub','M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',open],
 ['রিমাইন্ডার','M12 7v5l3 2M12 3a9 9 0 100 18 9 9 0 000-18z',()=>go('tasks')],
 ['স্মার্ট টুলস','M13 2L4 14h7l-1 8 9-12h-7z',()=>go('tools')],
 ['মেমরি','M9 18h6M10 21h4M12 3a6 6 0 00-3 11v1h6v-1a6 6 0 00-3-11z',()=>q1('mem').click()]
].forEach(([n,d,f])=>{const b=document.createElement('button');b.className='hn';b.innerHTML=icon(d)+'<span>'+n+'</span>';b.onclick=()=>{q1('menu').classList.remove('on');f()};gear?gear.before(b):q1('menu').append(b)});

/* Extra settings, added below the existing ones */
const sw=(k,t)=>`<label>${t}<input type="checkbox" data-k="${k}"></label>`;
const sel=(k,t,o)=>`<label>${t}<select data-k="${k}" style="width:auto">${o.map(([v,n])=>`<option value="${v}">${n}</option>`).join('')}</select></label>`;
const btn=(a,t)=>`<button data-a="${a}">${t}</button>`;
const box=document.createElement('div');
box.innerHTML=[
 ['সাধারণ',sw('enter','Enter চাপলে পাঠাও')],
 ['চেহারা',sel('size','লেখার আকার',[[14,'ছোট'],[16,'মাঝারি'],[19,'বড়']])+sw('motion','অ্যানিমেশন কমাও')+['#2f6bff','#8b5cf6','#10b981','#f59e0b'].map((c,i)=>btn('c'+c,'রং: '+['নীল','বেগুনি','সবুজ','সোনালি'][i])).join('')],
 ['ভয়েস',sel('rate','পড়ার গতি',[[0.9,'ধীর'],[1.1,'স্বাভাবিক'],[1.35,'দ্রুত']])+btn('test','ভয়েস পরীক্ষা')],
 ['AI',sel('len','উত্তরের দৈর্ঘ্য (Gemini চ্যাট)',[['short','ছোট'],['normal','স্বাভাবিক'],['long','বিস্তারিত']])+btn('hub','Skills Hub')],
 ['নোটিফিকেশন',sw('beep','উত্তর এলে শব্দ')+sw('vib','উত্তর এলে ভাইব্রেশন')],
 ['মেমরি',sw('mem','টাইপ করা চ্যাটে মেমরি ব্যবহার')+btn('mems','মেমরি দেখুন ও মুছুন')],
 ['প্রাইভেসি',btn('copy','এই চ্যাট কপি করুন')+btn('delkey','সেভ করা API Key মুছুন')],
 ['অ্যাডভান্সড',btn('reset','এই নতুন সেটিংস রিসেট')]
].map(([h,b])=>`<h3>${h}</h3><div class="card">${b}</div>`).join('');
q1('set').append(box);
function apply_(){document.body.classList.toggle('calm',P.motion);
 let s=q1('h_size');if(!s){s=document.createElement('style');s.id='h_size';document.head.append(s)}s.textContent=`#log .m{font-size:${+P.size}px}`;
 box.querySelectorAll('[data-k]').forEach(e=>e.type==='checkbox'?e.checked=P[e.dataset.k]:e.value=P[e.dataset.k])}
box.onchange=e=>{const k=e.target.dataset.k;if(!k)return;P[k]=e.target.type==='checkbox'?e.target.checked:(k==='len'?e.target.value:+e.target.value);save();apply_()};
box.onclick=e=>{const a=e.target.closest('button')?.dataset.a;if(!a)return;
 if(a[0]==='c'&&a[1]==='#'){q1('s_color').value=a.slice(1);cfg.color=a.slice(1);store('cfg',cfg);apply()}
 if(a==='test'){const u=new SpeechSynthesisUtterance('আমি RS AI, ভয়েস ঠিক আছে।');u.lang='bn-BD';window.speechSynthesis?.speak(u)}
 if(a==='hub')open();
 if(a==='mems')q1('mem').click();
 if(a==='copy')navigator.clipboard?.writeText(hist.map(m=>(m.role==='user'?'আমি: ':'RS AI: ')+m.content).join('\n\n')).then(()=>alert('কপি হয়েছে'),()=>alert('কপি করা যায়নি'));
 if(a==='delkey'&&confirm('সেভ করা Gemini key মুছবেন?')){gkey='';store('gkey','');window.Android?.setKey?.('');alert('Key মুছে ফেলা হয়েছে')}
 if(a==='reset'){localStorage.removeItem('rshub');location.reload()}};
apply_();

/* Hooks that make the settings work */
q1('bar').addEventListener('keydown',e=>{if(!P.enter&&e.key==='Enter'&&e.target.id==='q')e.stopPropagation()},true);
if(window.speechSynthesis){const sp=speechSynthesis.speak.bind(speechSynthesis);speechSynthesis.speak=u=>{u.rate=P.rate;sp(u)}}
const oh=window.onHist;window.onHist=m=>{oh?.(m);if(m.at(-1)?.role!=='assistant')return;
 if(P.vib)navigator.vibrate?.(120);
 if(P.beep)try{const c=new AudioContext(),o=c.createOscillator(),g=c.createGain();g.gain.value=.08;o.connect(g).connect(c.destination);o.frequency.value=880;o.start();o.stop(c.currentTime+.15);o.onended=()=>c.close()}catch(e){}};
const f=window.fetch;window.fetch=(u,o)=>{
 if(typeof o?.body==='string'&&String(u).includes('GenerateContent'))try{const j=JSON.parse(o.body),x=j.systemInstruction?.parts?.[0];
  if(x){if(!P.mem&&mems.length)x.text=x.text.split(' মনে রাখো: '+mems.join('; ')).join('');
   if(P.len==='short')x.text+=' Keep answers very short.';if(P.len==='long')x.text+=' Give detailed, thorough answers.';
   if(vip())SKILLS.forEach(s=>{if(P.skills[s[0]])x.text+=' '+s[3]});o={...o,body:JSON.stringify(j)}}}catch(e){}
 return f(u,o)};
})();
