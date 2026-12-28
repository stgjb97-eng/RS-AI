(()=>{
const API='https://script.google.com/macros/s/AKfycbxjXBnRoczuL0ToQ0HR5eY5YDZtqCAmwuTYII22IENJnZ2VvlCBLlzj4kXF8S0S-htRjg/exec';
const get=(k,d)=>{try{return localStorage.getItem(k)||d}catch(e){return d}},set=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
let uid=get('vipuid');if(!uid){uid=crypto.randomUUID();set('vipuid',uid)}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
document.head.insertAdjacentHTML('beforeend',`<style>
#vip{position:fixed;inset:0;z-index:30;overflow:auto;display:none;padding:16px 14px calc(30px + env(safe-area-inset-bottom));background:radial-gradient(circle at 50% 0,#4b137f,#12061f 65%);color:#fff;text-align:center}
#vip.on{display:block}#vip .c{border:1px solid #a855f7;border-radius:18px;background:#2a0f4acc;padding:14px;margin:12px 0;box-shadow:0 0 18px #7e22ce66}
#vip .g{display:grid;grid-template-columns:1fr 1fr;gap:10px}#vip .g .c{margin:0}
#vip button{border:0;border-radius:30px;padding:11px 16px;font-weight:700;background:linear-gradient(#ffe680,#f5a800);color:#2b1600}
#vip input{width:100%;box-sizing:border-box;margin:6px 0;padding:12px;border-radius:12px;border:1px solid #a855f7;background:#1a0930;color:#fff}
#vip img{width:130px;height:130px;border-radius:50%;object-fit:cover;box-shadow:0 0 26px #a855f7}</style>`);
const box=document.createElement('div');box.id='vip';document.body.append(box);
let data=null,msg='';
const q=s=>box.querySelector(s);
async function call(body){
 if(!API){msg='পেমেন্ট সার্ভার এখনো সেটআপ হয়নি।';return draw()}
 msg='অপেক্ষা করুন…';draw();
 try{const r=await(await fetch(API,{method:'POST',body:JSON.stringify({uid,name:get('vipname',''),phone:get('vipphone',''),...body})})).json();
  if(r.error)msg=r.error;else{data=r;msg='';set('vipuntil',r.user.until);badge()}}
 catch(e){msg='সংযোগ হয়নি। আবার চেষ্টা করুন।'}draw()}
function badge(){if(+get('vipuntil',0)>Date.now()){const b=[...document.querySelectorAll('header button')].find(x=>/প্রিমিয়াম|VIP/.test(x.textContent));const s=b?.querySelector('span');if(s)s.textContent='VIP ✓'}}
const fallback=['Free Trial','Day VIP','Weekly VIP','Monthly VIP','6 Months VIP','1 Year VIP','Unlimited VIP'].map(name=>({name}));
function draw(){
 const u=data?.user||{},on=u.until>Date.now(),last=data?.last;
 box.innerHTML=`<button data-x>← ফিরে যান</button><h2>👑 RS AI VIP</h2>
<div class="c"><img src="${esc(get('vippic','rs-vip.jpg'))}" alt=""><br><label>ছবি বদলান <input type="file" accept="image/*" data-pic></label>
<input data-n="vipname" placeholder="আপনার নাম" value="${esc(get('vipname',''))}"><input data-n="vipphone" type="tel" placeholder="ফোন নম্বর" value="${esc(get('vipphone',''))}">
<p>${on?'👑 Premium চালু: '+esc(u.plan)+'<br>মেয়াদ: '+(u.until-Date.now()>3e9*1e3?'Unlimited':new Date(u.until).toLocaleString('bn-BD')):'Status: ফ্রি'}</p>
${last?`<p>শেষ পেমেন্ট (${esc(last.trx)}): ${{pending:'⏳ Pending',approved:'✅ Approved',rejected:'❌ Rejected'}[last.status]}</p>`:''}<small>ID: ${uid}</small></div>
<p>${esc(msg)}</p><div class="g">${(data?.plans||fallback).map(p=>`<div class="c">👑<br><b>${esc(p.name)}</b><p>${p.id==='trial'?'ফ্রি':p.price>0?'৳ '+esc(p.price):'দাম শীঘ্রই'}<br><small>${p.days>0&&p.days<99999?p.days+' দিন':''} ${esc(p.note||'')}</small></p><button data-p="${esc(p.id||'')}">নির্বাচন করুন</button></div>`).join('')}</div><div data-pay></div>`;
}
function payBox(p){
 const n=data.pay,m=['bkash','nagad'].filter(k=>n[k]);
 q('[data-pay]').innerHTML=!(p.price>0)||!m.length?'<div class="c">এই প্যাকেজের পেমেন্ট এখনো চালু হয়নি।</div>':`<div class="c"><h3>${esc(p.name)} · ৳${esc(p.price)}</h3>${m.map(k=>`<p>${k==='bkash'?'বিকাশ':'নগদ'}: <b>${esc(n[k])}</b> <button data-c="${esc(n[k])}">Copy</button></p>`).join('')}
<p>Send Money করে নিচে লিখুন</p><p>${m.map((k,i)=>`<label><input style="width:auto" type="radio" name="m" value="${k}" ${i?'':'checked'}> ${k==='bkash'?'বিকাশ':'নগদ'}</label> `).join('')}</p>
<input data-s type="tel" placeholder="Sender Number"><input data-t placeholder="Transaction ID"><button data-ok="${esc(p.id)}">Payment Confirm</button></div>`;
 q('[data-pay]').scrollIntoView({behavior:'smooth'})}
box.onclick=e=>{const d=e.target.dataset;
 if('x'in d)box.classList.remove('on');
 if('p'in d){const p=data?.plans.find(x=>x.id===d.p);if(!p){msg='পেমেন্ট সার্ভার এখনো সেটআপ হয়নি।';return draw()}p.id==='trial'?call({a:'buy',plan:'trial'}):payBox(p)}
 if(d.c)navigator.clipboard?.writeText(d.c);
 if(d.ok)call({a:'buy',plan:d.ok,method:q('[name=m]:checked').value,sender:q('[data-s]').value.trim(),trx:q('[data-t]').value})};
box.onchange=e=>{const t=e.target;if(t.dataset.n)set(t.dataset.n,t.value.trim());
 if('pic'in t.dataset&&t.files[0])createImageBitmap(t.files[0]).then(i=>{const c=document.createElement('canvas'),s=Math.min(i.width,i.height);c.width=c.height=300;c.getContext('2d').drawImage(i,(i.width-s)/2,(i.height-s)/2,s,s,0,0,300,300);set('vippic',c.toDataURL('image/jpeg',.8));draw()})};
window.rsVip=()=>{box.classList.add('on');draw();if(API)call({a:'me'})};
const back=window.rsBack;window.rsBack=()=>box.classList.contains('on')?(box.classList.remove('on'),true):!!back?.();
setTimeout(badge,500);
})();
