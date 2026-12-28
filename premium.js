(()=>{
const API='https://script.google.com/macros/s/AKfycbxjXBnRoczuL0ToQ0HR5eY5YDZtqCAmwuTYII22IENJnZ2VvlCBLlzj4kXF8S0S-htRjg/exec';
const get=(k,d)=>{try{return localStorage.getItem(k)||d}catch(e){return d}},set=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
let uid=get('vipuid');if(!uid){uid=crypto.randomUUID();set('vipuid',uid)}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const gname=()=>window.Android?.accountName?.()||'',uname=()=>gname()||get('vipname','');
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
let data=null,msg='',view='home',plan=null,method='',trx='',sender='';
const names=['Free Trial','Day VIP','Weekly VIP','Monthly VIP','6 Months VIP','1 Year VIP','Unlimited VIP'];
const icon={trial:'🎁',day:'👑',week:'📅',month:'💎',half:'💎',year:'🏆',unl:'♾️'};
const feats=['🎙️ ভয়েস কথোপকথন','💬 টেক্সট চ্যাট','✨ Gemini Live প্রাকৃতিক ভয়েস','📱 অ্যাপ খোলা','🖐️ ফোন কন্ট্রোল','✉️ মেসেজ ও কল','📷 ক্যামেরা ও স্ক্রিন শেয়ার'];
const days=p=>p.days>=99999?'আজীবন':p.days>0?p.days+' দিন':'';
const price=p=>p.id==='trial'?'ফ্রি':p.price>0?'৳ '+esc(p.price):'দাম শীঘ্রই';
async function call(body){
 msg='অপেক্ষা করুন…';draw();
 try{const r=await(await fetch(API,{method:'POST',body:JSON.stringify({uid,name:uname(),phone:get('vipphone',''),...body})})).json();
  if(r.error)msg=r.error;else{data=r;msg=body.a==='buy'?'✅ জমা হয়েছে':'';set('vipuntil',r.user.until);badge();if(body.a==='buy'){view='home';trx=sender=''}}}
 catch(e){msg='সংযোগ হয়নি। আবার চেষ্টা করুন।'}draw()}
function badge(){if(+get('vipuntil',0)>Date.now()){const b=[...document.querySelectorAll('header button')].find(x=>/প্রিমিয়াম|VIP/.test(x.textContent));const s=b?.querySelector('span');if(s)s.textContent='VIP ✓'}}
const head=()=>`<div class="ring"><img src="${esc(get('vippic','rs-vip.jpg'))}" alt="RS AI"></div>`;
function home(){
 const u=data?.user||{},on=u.until>Date.now(),last=data?.last;
 return `${head()}<h2 style="margin:6px">👑 RS AI VIP</h2><div class="gold">প্রিমিয়াম প্ল্যান</div>
<div class="c"><b>${esc(uname()||'ব্যবহারকারী')}</b><br>${on?'👑 '+esc(u.plan)+' চালু<br><small>মেয়াদ: '+(u.until-Date.now()>3e12?'আজীবন':new Date(u.until).toLocaleString('bn-BD'))+'</small>':'<small>ফ্রি প্ল্যান</small>'}
${last?`<br><small>শেষ পেমেন্ট ${esc(last.trx)}: ${{pending:'⏳ যাচাই চলছে',approved:'✅ Approved',rejected:'❌ বাতিল'}[last.status]}</small>`:''}</div>
<div class="g">${(data?.plans||names.map(name=>({name}))).map(p=>`<div class="c"><div class="big">${icon[p.id]||'👑'}</div><b>${esc(p.name)}</b><div class="price">${data?price(p):'…'}</div><small>${days(p)}</small><br><button data-p="${esc(p.id||'')}">নির্বাচন করুন ›</button></div>`).join('')}</div>
<div class="c"><small>ছবি ও তথ্য</small><input type="file" accept="image/*" data-pic>${gname()?'':`<input data-n="vipname" placeholder="আপনার নাম" value="${esc(uname())}">`}<input data-n="vipphone" type="tel" placeholder="ফোন নম্বর" value="${esc(get('vipphone',''))}"><small>ID: ${uid}</small></div>`}
function detail(){const p=plan;return `${head()}<div class="c"><div class="big">${icon[p.id]||'👑'}</div><b>${esc(p.name)}</b><div class="price">${price(p)}</div><small>${days(p)} ${esc(p.note||'')}</small></div>
<div class="gold">✦ RS AI-তে যা যা পাবেন ✦</div>${feats.map(f=>`<div class="c row">✅ ${f}</div>`).join('')}
<div class="c row">👑 <b>VIP ব্যাজ</b> (শুধু VIP-এর জন্য)</div><small>ওপরের বাকি সুবিধাগুলো এখন ফ্রি প্ল্যানেও চালু আছে।</small>
<button class="wide" data-up>🚀 ${p.id==='trial'?'ফ্রি ট্রায়াল চালু করুন':'আপগ্রেড করুন এখনই'} ›</button>`}
function pay(){const p=plan,n=data.pay,k=n[method]?method:n.bkash?'bkash':'nagad';method=k;
 return `<div class="gold">${esc(p.name)} • ৳${esc(p.price)}</div>${head()}<h2 style="margin:4px">RS AI</h2><div class="gold">Payment Page</div>
<div class="c"><p>🛡️ Payment Method</p><div class="m">${[['bkash','বিকাশ','bk'],['nagad','নগদ','ng']].filter(x=>n[x[0]]).map(([id,t,c])=>`<button class="${c} ${k===id?'sel':''}" data-m="${id}"><img src="${id}.png" alt="" onerror="this.remove()">${t}<br><span style="font-size:12px">পেমেন্ট করুন</span></button>`).join('')}</div></div>
<div class="c">এই নম্বরে <b>Send Money</b> করুন<br><small>${k==='bkash'?'বিকাশ':'নগদ'} • পার্সোনাল</small><div class="price">${esc(n[k])}</div><button data-c="${esc(n[k])}">📋 Copy</button></div>
<div class="gold">✓ টাকা পাঠানোর পর লিখুন</div>
<div class="c">Transaction ID<input data-t value="${esc(trx)}" placeholder="Enter Transaction ID"><button data-paste="t">Paste</button></div>
<div class="c">Sender Number (আপনার নম্বর)<input data-s type="tel" value="${esc(sender)}" placeholder="01XXXXXXXXX"><button data-paste="s">Paste</button></div>
<button class="wide" data-ok>পেমেন্ট কনফার্ম করুন ›</button>
<div class="c"><small>🔒 আমরা কখনো আপনার PIN বা OTP চাই না।<br>✔️ Transaction ID যাচাই করার পরই VIP চালু হয়।</small></div>`}
function draw(){box.innerHTML=`<div style="text-align:left"><button data-x>‹ ফিরে যান</button></div><p>${esc(msg)}</p>`+(view==='pay'?pay():view==='detail'?detail():home())}
function back(){msg='';if(view==='home')box.classList.remove('on');else{view=view==='pay'?'detail':'home';draw()}}
function go(v){view=v;msg='';draw();box.scrollTop=0}
box.onclick=e=>{const t=e.target.closest('button');if(!t)return;const d=t.dataset;
 if('x'in d)return back();
 if('p'in d){plan=data?.plans.find(x=>x.id===d.p);if(plan)go('detail');else call({a:'me'})}
 if('up'in d){if(plan.id==='trial'){view='home';call({a:'buy',plan:'trial'})}else if(plan.price>0&&(data.pay.bkash||data.pay.nagad))go('pay');else{msg='এই প্যাকেজের পেমেন্ট এখনো চালু হয়নি।';draw();box.scrollTop=0}}
 if(d.m){method=d.m;draw()}
 if(d.c){navigator.clipboard?.writeText(d.c);t.textContent='✓ কপি হয়েছে'}
 if(d.paste){const i=box.querySelector('[data-'+d.paste+']');Promise.resolve(navigator.clipboard?.readText()).then(v=>{if(!v)throw 0;i.value=v.trim();d.paste==='t'?trx=i.value:sender=i.value}).catch(()=>{i.focus();i.placeholder='চেপে ধরে পেস্ট করুন'})}
 if('ok'in d){call({a:'buy',plan:plan.id,method,trx,sender:sender.trim()});box.scrollTop=0}};
box.oninput=e=>{const t=e.target;if('t'in t.dataset)trx=t.value;if('s'in t.dataset)sender=t.value;if(t.dataset.n)set(t.dataset.n,t.value.trim())};
box.onchange=e=>{const t=e.target;if('pic'in t.dataset&&t.files[0])createImageBitmap(t.files[0]).then(i=>{const c=document.createElement('canvas'),s=Math.min(i.width,i.height);c.width=c.height=300;c.getContext('2d').drawImage(i,(i.width-s)/2,(i.height-s)/2,s,s,0,0,300,300);set('vippic',c.toDataURL('image/jpeg',.8));draw()})};
window.rsVip=()=>{view='home';msg='';box.classList.add('on');draw();call({a:'me'})};
const old=window.rsBack;window.rsBack=()=>box.classList.contains('on')?(back(),true):!!old?.();
setTimeout(badge,500);
})();
