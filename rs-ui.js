// RS AI UI ধাপ ১: ভয়েস মোড সেটিংসে, গ্লোব বাদ, বল অন/অফ, স্পষ্ট সুইচ, ছোট এরর
(()=>{
const D=document,MODES=['সহকারী','সঙ্গী','শান্ত','উৎসাহ','কল'];
const E=(t,c,x)=>{const e=D.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e};
D.head.append(E('style','',`
#globe,#modes{display:none!important}
body.rs-noball #orb{display:none!important}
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
.rs-err summary{color:#ff8a8a;min-height:32px}.rs-err div{font-size:11px;opacity:.7;word-break:break-all}`));

let ball=true;try{ball=localStorage.getItem('rsball')!=='0'}catch(e){}
const applyBall=()=>D.body.classList.toggle('rs-noball',!ball);applyBall();

// আসল মোড বাটন (লুকানো থাকলেও click() কাজ করে)
const orig=n=>[...D.querySelectorAll('#modes button')].find(b=>b.textContent.trim()===n);
const box=E('div');box.id='rsui';box.append(E('h4','','ভয়েস মোড'));
const btns=MODES.map(n=>{const b=E('button','',n);b.type='button';b.onclick=()=>{orig(n)?.click();sync()};box.append(b);return b});
const tb=E('button','','অ্যাপের ভাসমান AI বল');tb.type='button';
tb.onclick=()=>{ball=!ball;try{localStorage.setItem('rsball',ball?'1':'0')}catch(e){}applyBall();sync()};
box.append(tb);
function sync(){btns.forEach((b,i)=>b.classList.toggle('sel',!!orig(MODES[i])?.classList.contains('sel')));tb.classList.toggle('sel',ball)}

function tidy(){
 const set=D.getElementById('set');if(!set)return;
 if(!box.isConnected){const h=set.querySelector('h3');h?h.before(box):set.append(box);sync()}
 // পুরোনো অনুভূমিক/খাড়া মোড বার লুকানো
 D.querySelectorAll('button').forEach(b=>{if(b.textContent.trim()!=='কল'||box.contains(b))return;
  const p=b.parentElement,t=[...p.children].map(c=>c.textContent.trim());
  if(MODES.every(m=>t.includes(m)))p.style.setProperty('display','none','important')});
 // "অ্যাপ সাজান" লুকানো, "চ্যাট মুছুন" রেখে দেওয়া
 set.querySelectorAll('h3').forEach(h=>{const c=h.nextElementSibling;
  if(h.textContent.trim()!=='অ্যাপ সাজান'||!c||h.hidden)return;
  const del=[...c.querySelectorAll('button')].find(b=>/মুছ/.test(b.textContent));
  if(del){const k=E('div','card');k.append(del);c.after(k)}
  h.hidden=true;c.style.display='none'});
 // লম্বা এরর ছোট করা; বিস্তারিত ট্যাপ করলে ও console-এ
 set.querySelectorAll('*').forEach(e=>{const t=e.textContent;
  if(e.children.length||t.length<90||e.closest('.rs-err')||!/সেভ হয়নি:|https?:\/\//.test(t))return;
  console.warn('RS diagnostic:',t);
  const d=E('details','rs-err');d.append(E('summary','',/Drive/.test(t)?'Gmail সেভ: সংযুক্ত নয় (Drive API বন্ধ)':'সংযোগে সমস্যা (বিস্তারিত)'),E('div','',t));
  e.textContent='';e.append(d)});
}
tidy();setInterval(tidy,800);
})();
