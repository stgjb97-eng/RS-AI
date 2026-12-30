(()=>{
const D=document,$=i=>D.getElementById(i),E=(t,c,x)=>{const e=D.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e};
D.head.append(E('style','',`.rsc{margin:14px 12px;padding:14px;border-radius:18px;background:#ffffff10;border:1px solid #ffffff30;backdrop-filter:blur(12px);color:#fff}
.rsc button,.rsc input{display:block;width:100%;box-sizing:border-box;margin-top:10px;padding:13px;border-radius:14px;border:1px solid #4cc9ff60;background:#ffffff12;color:#fff;font:inherit;text-align:left}
#rsk{position:fixed;inset:0;z-index:9998;background:#090b14;overflow:auto;padding:30px 4px}`));

/* RS Skill */
const F=['মাইক নিয়ন্ত্রণ','Gemini Key','লাইভ ভয়েস / ব্যাকগ্রাউন্ড','ভয়েস গার্ডিয়ান','স্মৃতি','ভবিষ্যৎ কাজ','অটো রিপ্লাই','Pilot Mode','মিডিয়া টুলস','RS Pro','RS Plus','RS ল্যাব','ফোন আনলক PIN','ফোনের অ্যাপ','স্মার্ট স্কিল','ভয়েস ও নাম সেটিংস','শর্টকাট নেম'];
function skills(){const s=E('div');s.id='rsk';const c=E('div','rsc');c.append(E('h2','','⭐ RS Skill'));const x=E('button','','← ব্যাক');x.onclick=()=>s.remove();c.append(x);
F.forEach(n=>{const b=E('button','','🔒 '+n);b.onclick=()=>{if(!window.rsVipActive?.()){alert('আপনার প্রিমিয়াম প্ল্যান নেই। '+n+' ব্যবহার করতে প্ল্যান নিন।');s.remove();window.rsNeed?.()}else alert(n+' শিগগিরই আসছে।')};c.append(b)});s.append(c);D.body.append(s)}

/* সেটিংস: প্রোফাইল (অটো সেভ), RS Skill, মোড উপর-নিচ */
const card=E('div','rsc');let P={};try{P=JSON.parse(localStorage.getItem('rs_profile'))||{}}catch(e){}
const save=()=>{try{localStorage.setItem('rs_profile',JSON.stringify(P))}catch(e){}};
const img=E('img');img.style.cssText='width:72px;height:72px;border-radius:50%;object-fit:cover';img.src=P.photo||'rs-ai-logo.jpg';
const nm=E('input');nm.placeholder='আপনার নাম';nm.value=P.name||'';nm.oninput=()=>{P.name=nm.value;save()};
const f=E('input');f.type='file';f.accept='image/*';f.onchange=()=>{if(!f.files[0])return;const i=new Image();i.onload=()=>{const c=E('canvas');c.width=c.height=256;const m=Math.min(i.width,i.height);c.getContext('2d').drawImage(i,(i.width-m)/2,(i.height-m)/2,m,m,0,0,256,256);img.src=P.photo=c.toDataURL('image/jpeg',.8);save();URL.revokeObjectURL(i.src)};i.src=URL.createObjectURL(f.files[0])};
const sk=E('button','','✨ RS Skill (স্মার্ট ফিচার)');sk.onclick=skills;card.append(img,nm,f,sk);
const chips=()=>[...D.querySelectorAll('button')].filter(b=>!b.closest('.rsc')&&['সহকারী','সঙ্গী','শান্ত','উৎসাহ','কল'].includes(b.textContent.trim()));
let done=false;const t=setInterval(()=>{const h=[...D.querySelectorAll('body *')].find(e=>!e.children.length&&e.textContent==='অ্যাপ সাজান');if(!h||done)return;done=true;clearInterval(t);
const box=h.nextElementSibling?.classList.contains('f')?h.parentElement:h.closest('div');box.before(card);box.style.display='none';
const list=chips();if(list.length){list.forEach(b=>{const v=E('button','',b.textContent);v.onclick=()=>b.click();card.append(v)});const row=list[0].parentElement;new IntersectionObserver(a=>row.style.visibility=a[0].isIntersecting?'hidden':'').observe(card)}},800);

/* Voice Wave: অ্যাপের বাইরে দেখানোর জন্য শব্দের মাত্রা পাঠায় */
if(window.Android?.orb){const buf=new Float32Array(512),rms=a=>Math.sqrt(a.reduce((s,x)=>s+x*x,0)/a.length);
const gate=window.voiceGate;if(gate)window.voiceGate=(f,send)=>{const ai=$('mic')?.className==='talk';let v;if(ai&&window.outAn){outAn.getFloatTimeDomainData(buf);v=rms(buf)}else v=rms(f);Android.orb(Math.min(1,v*7),ai);return gate(f,send)}}
/* পুরোপুরি বন্ধ */
window.rsQuit=()=>{window.rsStop?.();const u=new SpeechSynthesisUtterance('ভাই যান, আমি এখন বন্ধ হয়ে যাচ্ছি।');u.lang='bn-BD';if(!window.Android)try{speechSynthesis.speak(u)}catch(e){}
window.Android?.speak?.(u.text);setTimeout(()=>window.Android?.quitApp?window.Android.quitApp():window.close(),3500)};
})();
