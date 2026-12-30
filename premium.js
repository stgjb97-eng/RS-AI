(()=>{
const API='https://script.google.com/macros/s/AKfycbxjXBnRoczuL0ToQ0HR5eY5YDZtqCAmwuTYII22IENJnZ2VvlCBLlzj4kXF8S0S-htRjg/exec';
const get=(k,d)=>{try{return localStorage.getItem(k)||d}catch(e){return d}},set=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
let uid=get('vipuid');if(!uid){uid=crypto.randomUUID();set('vipuid',uid)}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const gname=()=>window.Android?.accountName?.()||'',uname=()=>{let n='';try{n=JSON.parse(get('nick','""'))||''}catch(e){}return gname()||get('vipname','')||n};
document.head.insertAdjacentHTML('beforeend',`<style>
#vip{position:fixed;inset:0;z-index:30;overflow:auto;display:none;padding:14px 14px calc(30px + env(safe-area-inset-bottom));background:linear-gradient(145deg,#12041f,#3b0f6b 45%,#14051f 80%);color:#fff;text-align:center}
#vip.on{display:block}#vip .c{border:1px solid #9d4edd;border-radius:18px;background:#2a0f4ad9;padding:12px;margin:10px 0;box-shadow:0 0 16px #7e22ce55}
#vip .g{display:grid;grid-template-columns:1fr 1fr;gap:10px}#vip .g .c{margin:0}
#vip button{border:0;border-radius:30px;padding:10px 14px;font-weight:700;background:linear-gradient(#fff0a8,#f5b000);color:#2b1600}
#vip input{width:100%;box-sizing:border-box;margin:5px 0;padding:13px;border-radius:12px;border:1px solid #9d4edd;background:#1a0930;color:#fff}
#vip .ring{position:relative;width:140px;height:140px;margin:6px auto}
#vip .ring:before{content:'';position:absolute;inset:0;border-radius:50%;background:conic-gradient(#ff1744,#ff174400 40%,#ff1744 55%,#ff174400 95%,#ff1744);animation:vspin 1.6s linear infinite;filter:drop-shadow(0 0 8px #ff1744)}
#vip .ring img{position:absolute;inset:6px;width:128px;height:128px;border-radius:50%;object-fit:cover}
@keyframes vspin{to{transform:rotate(360deg)}}
#vip .big{font-size:34px}#vip .price{font-size:24px;color:#ffd54a;font-weight:800}
#vip .row{text-align:left;border-radius:30px;padding:12px 16px;margin:8px 0}
#vip .gold{display:inline-block;padding:7px 22px;border-radius:30px;background:linear-gradient(#ffe680,#f5a800);color:#2b1600;font-weight:800}
#vip .wide{width:100%;font-size:18px;padding:15px;margin-top:10px}
#vip .m{display:flex;gap:10px}#vip .m button{flex:1;border-radius:16px;padding:14px;color:#fff;border:3px solid transparent;font-size:18px}
#vip .m img{height:42px;max-width:90%;object-fit:contain;display:block;margin:0 auto 4px;background:#fff;border-radius:8px;padding:3px}
#vip .bk{background:linear-gradient(#e2136e,#9c0a4a)}#vip .ng{background:linear-gradient(#f7941d,#d62a1f)}#vip .m .sel{border-color:#ffd54a;box-shadow:0 0 16px #ffd54a}
#vip small{color:#d6c2f0}</style>`);
const box=document.createElement('div');box.id='vip';document.body.append(box);
document.head.insertAdjacentHTML('beforeend',`<style>
#vip{background:#0f1220}#vip .c{background:#181c2e;border:1px solid #2c3250;box-shadow:none;border-radius:12px}
#vip button{background:#c9a44c;color:#14110a;border-radius:10px}#vip .gold{background:none;color:#e3c477;padding:6px}
#vip .price{color:#e3c477}#vip .row{border-radius:12px}#vip input{background:#111425;border-color:#2c3250}#vip small{color:#a9aec4}
#vip .m button{border-radius:12px;border-width:2px}#vip .bk{background:#b91260}#vip .ng{background:#c8541a}#vip .m .sel{border-color:#fff;box-shadow:none}#vip div.m{background:none;border:0;padding:0;margin:0;max-width:none;width:100%}
#need{position:fixed;inset:0;z-index:60;display:none;place-items:center;padding:20px;background:#000a}#need.on{display:grid}
#need div{max-width:340px;background:#181c2e;color:#fff;border:1px solid #2c3250;border-radius:16px;padding:20px;text-align:center;line-height:1.6}
#need button{display:block;width:100%;margin-top:10px;padding:13px;border-radius:10px;border:1px solid #2c3250;background:none;color:#fff;font-weight:700}
#need button[data-go-vip]{background:#c9a44c;border-color:#c9a44c;color:#14110a}</style>`);
let data=null,msg='',view='home',plan=null,method='',trx='',sender='';
const names=['Free Trial','Day VIP','Weekly VIP','Monthly VIP','6 Months VIP','1 Year VIP','Unlimited VIP'];
const feats=['ভয়েস কথোপকথন','টেক্সট চ্যাট','Gemini Live প্রাকৃতিক ভয়েস','অ্যাপ খোলা','ফোন কন্ট্রোল','মেসেজ ও কল','ক্যামেরা ও স্ক্রিন শেয়ার'];
const days=p=>p.days>=99999?'আজীবন':p.days>0?p.days+' দিন':'';
const price=p=>p.id==='trial'?'ফ্রি':p.price>0?'৳ '+esc(p.price):'দাম শীঘ্রই';
async function call(body){
 msg='অপেক্ষা করুন…';draw();
 try{const r=await(await fetch(API,{method:'POST',body:JSON.stringify({uid,name:uname(),phone:get('vipphone',''),...body})})).json();
  if(r.error)msg=r.error;else{data=r;msg=body.a==='buy'?'জমা হয়েছে':'';apply(r.user.until,r.user.plan);badge();if(body.a==='buy'){view='home';trx=sender=''}}}
 catch(e){msg='সংযোগ হয়নি। আবার চেষ্টা করুন।'}draw()}
function badge(){if(+get('vipuntil',0)>Date.now()){const b=[...document.querySelectorAll('header button')].find(x=>/প্রিমিয়াম|VIP/.test(x.textContent));const s=b?.querySelector('span');if(s)s.textContent='VIP'}}
const head=()=>`<div class="ring"><img src="rs-vip.jpg" alt="RS AI"></div>`;
function home(){
 const u=data?.user||{},on=u.until>Date.now(),last=data?.last;
 return `${head()}<h2 style="margin:6px">RS AI VIP</h2><div class="gold">প্রিমিয়াম প্ল্যান</div>
<div class="c"><b>${esc(uname()||'ব্যবহারকারী')}</b><br>${on?''+esc(u.plan)+' চালু<br><small>মেয়াদ: '+(u.until-Date.now()>3e12?'আজীবন':new Date(u.until).toLocaleString('bn-BD'))+'</small>':'<small>ফ্রি প্ল্যান</small>'}
${last?`<br><small>শেষ পেমেন্ট ${esc(last.trx)}: ${{pending:'যাচাই চলছে',approved:'Approved',rejected:'বাতিল'}[last.status]}</small>`:''}</div>
<div class="g">${(data?.plans||names.map(name=>({name}))).map(p=>`<div class="c"><b>${esc(p.name)}</b><div class="price">${data?price(p):'…'}</div><small>${days(p)}</small><br><button data-p="${esc(p.id||'')}">নির্বাচন করুন ›</button></div>`).join('')}</div>`}
function detail(){const p=plan;return `${head()}<div class="c"><b>${esc(p.name)}</b><div class="price">${price(p)}</div><small>${days(p)} ${esc(p.note||'')}</small></div>
<div class="gold">RS AI-তে যা যা পাবেন </div>${feats.map(f=>`<div class="c row">${f}</div>`).join('')}
<div class="c row"><b>VIP ব্যাজ</b> (শুধু VIP-এর জন্য)</div><small>কথা বলা সবার জন্য ফ্রি। বাকি সব সুবিধা শুধু VIP সদস্যদের জন্য।</small>
<button class="wide" data-up>${p.id==='trial'?'ফ্রি ট্রায়াল চালু করুন':'আপগ্রেড করুন এখনই'} ›</button>`}
function pay(){const p=plan,n=data.pay,k=n[method]?method:n.bkash?'bkash':'nagad';method=k;
 return `<div class="gold">${esc(p.name)} • ৳${esc(p.price)}</div>${head()}<h2 style="margin:4px">RS AI</h2><div class="gold">Payment Page</div>
<div class="c"><p>Payment Method</p><div class="m">${[['bkash','বিকাশ','bk'],['nagad','নগদ','ng']].filter(x=>n[x[0]]).map(([id,t,c])=>`<button class="${c} ${k===id?'sel':''}" data-m="${id}"><img src="${id}.png" alt="" onerror="this.remove()">${t}<br><span style="font-size:12px">পেমেন্ট করুন</span></button>`).join('')}</div></div>
<div class="c">এই নম্বরে <b>Send Money</b> করুন<br><small data-ml>${k==='bkash'?'বিকাশ':'নগদ'} • পার্সোনাল</small><div class="price" data-num>${esc(n[k])}</div><button data-copy data-c="${esc(n[k])}">Copy</button></div>
<div class="gold">টাকা পাঠানোর পর লিখুন</div>
<div class="c">Transaction ID<input data-t value="${esc(trx)}" placeholder="Enter Transaction ID"><button data-paste="t">Paste</button></div>
<div class="c">Sender Number (আপনার নম্বর)<input data-s type="tel" value="${esc(sender)}" placeholder="01XXXXXXXXX"><button data-paste="s">Paste</button></div>
<button class="wide" data-ok>পেমেন্ট কনফার্ম করুন ›</button>
<div class="c"><small>আমরা কখনো আপনার PIN বা OTP চাই না।<br>Transaction ID যাচাই করার পরই VIP চালু হয়।</small></div>`}
function draw(){box.innerHTML=`<div style="text-align:left"><button data-x>‹ ফিরে যান</button></div><p>${esc(msg)}</p>`+(view==='pay'?pay():view==='detail'?detail():home())}
function back(){msg='';if(view==='home')box.classList.remove('on');else{view=view==='pay'?'detail':'home';draw()}}
function go(v){view=v;msg='';draw();box.scrollTop=0}
box.onclick=e=>{const t=e.target.closest('button');if(!t)return;const d=t.dataset;
 if('x'in d)return back();
 if('p'in d){plan=data?.plans.find(x=>x.id===d.p);if(plan)go('detail');else call({a:'me'})}
 if('up'in d){if(plan.id==='trial'){view='home';call({a:'buy',plan:'trial'})}else if(plan.price>0&&(data.pay.bkash||data.pay.nagad))go('pay');else{msg='এই প্যাকেজের পেমেন্ট এখনো চালু হয়নি।';draw();box.scrollTop=0}}
 if(d.m){method=d.m;const num=data.pay[method],cp=box.querySelector('[data-copy]');box.querySelectorAll('[data-m]').forEach(b=>b.classList.toggle('sel',b.dataset.m===method));box.querySelector('[data-ml]').textContent=(method==='bkash'?'বিকাশ':'নগদ')+' • পার্সোনাল';box.querySelector('[data-num]').textContent=num;cp.dataset.c=num;cp.textContent='Copy'}
 if(d.c){navigator.clipboard?.writeText(d.c);t.textContent='কপি হয়েছে'}
 if(d.paste){const i=box.querySelector('[data-'+d.paste+']');Promise.resolve(navigator.clipboard?.readText()).then(v=>{if(!v)throw 0;i.value=v.trim();d.paste==='t'?trx=i.value:sender=i.value}).catch(()=>{i.focus();i.placeholder='চেপে ধরে পেস্ট করুন'})}
 if('ok'in d){call({a:'buy',plan:plan.id,method,trx,sender:sender.trim()});box.scrollTop=0}};
box.oninput=e=>{const t=e.target;if('t'in t.dataset)trx=t.value;if('s'in t.dataset)sender=t.value;if(t.dataset.n)set(t.dataset.n,t.value.trim())};
window.rsVip=()=>{view='home';msg='';box.classList.add('on');draw();call({a:'me'})};
const old=window.rsBack;window.rsBack=()=>box.classList.contains('on')?(back(),true):!!old?.();
/* VIP গেট: মেয়াদ সবসময় সার্ভার থেকে যাচাই হয় */
let until=null,checked=0;
const active=()=>until>Date.now();
const need=document.createElement('div');need.id='need';document.body.append(need);
function popup(text){need.innerHTML=`<div role="dialog" aria-modal="true"><p>${text||'আপনার এখন প্রিমিয়াম প্ল্যান নেই। প্রিমিয়াম প্ল্যান ছাড়া এই ফিচারগুলো ব্যবহার করতে পারবেন না। VIP নিন এবং সব সুবিধা উপভোগ করুন।'}</p><button data-go-vip>Upgrade to VIP</button><button>পরে করব</button></div>`;need.classList.add('on')}
need.onclick=e=>{const b=e.target.closest('button');if(!b&&e.target!==need)return;need.classList.remove('on');if(b&&'goVip'in b.dataset)window.rsVip()};
function lock(){const A=window.Android;A?.stopShare?.();A?.setRead?.(false);A?.setReply?.(false)}
function apply(u,plan){set('vipplan',plan||'');until=+u||0;checked=Date.now();set('vipuntil',until);set('vipcheck',checked);const box_=document.getElementById('q');if(box_)box_.readOnly=!(until>Date.now());const s=document.querySelector('#pro span');if(s)s.textContent=active()?'VIP':'প্রিমিয়াম';if(!active())lock()}
async function refresh(){try{const r=await(await fetch(API,{method:'POST',body:JSON.stringify({uid,name:uname(),phone:get('vipphone',''),a:'me'})})).json();if(!r.user)return false;apply(r.user.until,r.user.plan);return true}catch(e){return false}}
const LOCKED='#scan,#att,#scr,#img,#plus button,#g button,[data-go=tasks],[data-go=tools],#share,#mem,#mem2';
const isLocked=t=>t.closest(LOCKED)||/ফোন কন্ট্রোল/.test(t.closest('button')?.textContent||'')||(t.matches('input[type=checkbox]')&&/মেসেজ পড়ে|অটো রিপ্লাই/.test(t.closest('label')?.textContent||''));
function guard(e,el,retry){
 if(active()&&Date.now()-checked<300000)return;
 e.preventDefault();e.stopImmediatePropagation();
 refresh().then(ok=>{if(active()){if(ok||until)retry(el)}else popup(ok?'':'VIP যাচাই করা যায়নি। ইন্টারনেট সংযোগ দেখে আবার চেষ্টা করুন।')})}
document.addEventListener('click',e=>{const t=e.target;if(t.id==='img'||!isLocked(t))return;guard(e,t.closest('button')||t,x=>x.click())},true);
/* ফ্রি প্ল্যানে শুধু কথা বলা: অ্যাপ খোলা, ছবি বানানো ইত্যাদি বন্ধ */
window.rsVipActive=active;window.rsNeed=()=>popup();
const NOPRO="You don't have a Premium Plan. Upgrade to Premium to unlock this feature.";
window.rsRequire=run=>active()?run():refresh().then(ok=>active()?run():popup(ok?NOPRO:'VIP যাচাই করা যায়নি। ইন্টারনেট সংযোগ দেখে আবার চেষ্টা করুন।'));
const deny=()=>{popup();return 'এই সুবিধার জন্য VIP প্ল্যান লাগবে।'};
const cmd=window.command;window.command=t=>active()?cmd(t):command_ok(t)?deny():null;
for(const f of ['banana_','logo_','draw_']){const old=window[f];window[f]=(...x)=>active()?old(...x):Promise.resolve(deny())}
/* প্ল্যানের তথ্য, যাতে RS জিজ্ঞেস করলে ঠিক বলতে পারে */
window.vipInfo=()=>{
 const u=until??+get('vipuntil',0),left=u-Date.now();
 if(until===null&&!u)return 'আপনার প্ল্যান এখনো যাচাই করা যায়নি।';
 if(!(left>0))return 'এই মুহূর্তে আপনার কোনো প্রিমিয়াম প্ল্যান নেই।';
 const name=get('vipplan','')||'প্রিমিয়াম';
 if(left>3e12)return 'আপনার '+name+' প্ল্যান চালু আছে, মেয়াদ আজীবন।';
 const rest=left>864e5?Math.ceil(left/864e5).toLocaleString('bn-BD')+' দিন':Math.ceil(left/36e5).toLocaleString('bn-BD')+' ঘণ্টা';
 return 'আপনার '+name+' প্ল্যান চালু আছে। আর '+rest+' বাকি, শেষ হবে '+new Date(u).toLocaleDateString('bn-BD',{timeZone:'Asia/Dhaka',dateStyle:'long'})+' তারিখে।'};
const persona_=window.persona;
window.persona=()=>(persona_?.()||'')+' ব্যবহারকারী প্রিমিয়াম, VIP, সাবস্ক্রিপশন বা প্ল্যানের কথা জিজ্ঞেস করলে (এমনকি "তোমার প্ল্যান" বললেও) সে এই RS AI অ্যাপে তার নিজের প্ল্যান বোঝায়। নিজের সাবস্ক্রিপশন নেই বা তুমি ফ্রি, এমন কথা বলবে না। শুধু এই তথ্য থেকে উত্তর দাও: '+window.vipInfo();

/* চ্যাট বক্স শুধু প্রিমিয়ামে */
const NOCHAT='শুনুন, এই মুহূর্তে আপনার প্রিমিয়াম প্ল্যান নেই। চ্যাট বক্স ব্যবহার করতে হলে প্রিমিয়াম প্ল্যান লাগবে। প্রিমিয়াম নিলে আমার সাথে লিখে লিখেও কথা বলতে পারবেন।';
const chatOk=()=>active()||(+get('vipuntil',0)>Date.now()&&Date.now()-+get('vipcheck',0)<864e5);
const chatLock=()=>{const q=document.getElementById('q');if(q)q.readOnly=!chatOk()};
let telling=0;
function noChat(){
 if(Date.now()-telling<4000)return;telling=Date.now();popup(NOCHAT);
 window.rsStop?.();const A=window.Android;
 if(A?.notice)A.notice(NOCHAT);else if(A?.speak)A.speak(NOCHAT);else if(window.speechSynthesis){const u=new SpeechSynthesisUtterance(NOCHAT);u.lang='bn-BD';speechSynthesis.speak(u)}}
document.addEventListener('click',e=>{if(!e.target.closest('#q,#send')||chatOk())return;
 e.preventDefault();e.stopImmediatePropagation();const q=document.getElementById('q');q.blur();
 refresh().then(()=>{chatLock();if(chatOk())q.focus();else noChat()})},true);
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='q'&&!chatOk()){e.preventDefault();e.stopImmediatePropagation();noChat()}},true);
chatLock();setTimeout(()=>window.Android?.warm?.(NOCHAT),3000);
refresh();setInterval(()=>{chatLock();if(until&&!active())apply(until);refresh()},60000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh()});
setTimeout(badge,500);
})();
