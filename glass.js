/* RS AI: Glass UI + নতুন হোম লেআউট + ফাস্ট টাচ */
(()=>{
/* ---- ফাস্ট টাচ: স্ক্রিন স্থির হওয়া মাত্র পরের কাজ ---- */
const sleep=t=>new Promise(r=>setTimeout(r,t));
window.rsSettle=async(first=250,max=1500)=>{
 const read=()=>Android.ctl('screen',0,'',false),end=Date.now()+max;
 await sleep(first);let a=read();
 while(Date.now()<end){await sleep(120);const b=read();if(b===a)return b;a=b}
 return a};

const css=document.createElement('style');
css.textContent=`
body{background:radial-gradient(circle at 10% 18%,#1fb6ff40,transparent 42%),radial-gradient(circle at 92% 48%,#a63cff40,transparent 45%),radial-gradient(circle at 30% 96%,#2ff5c926,transparent 40%),#090b14!important}
main,section#chat{background:transparent!important}
body>header,body.home .tiles button,body nav,#scr{background:linear-gradient(135deg,#ffffff1f,#ffffff08)!important;backdrop-filter:blur(18px) saturate(160%);-webkit-backdrop-filter:blur(18px) saturate(160%);box-shadow:inset 0 1px 0 #ffffff40,0 8px 24px #0006}
body>header{border:1px solid #ffffff2b!important}
#rsname{margin:4px 0 8px;text-align:center;font-size:17px}
body:not(.home) #rsname{display:none!important}
body.home #chat #globe{max-height:46vh!important;max-width:100%!important;width:100%!important;object-fit:contain}
#scr{position:fixed!important;inset:auto auto var(--navh,90px) 12px!important;margin:0!important;width:auto!important;padding:8px 12px!important;font-size:12px!important;border:1px solid #4fd8ff80!important;border-radius:14px!important;color:#fff;z-index:1}
body:not(.home) #scr,body:has(#set.on) #scr{display:none!important}
body nav{position:relative;margin:0 10px 10px!important;border:1px solid #ffffff40!important;border-radius:40px!important;padding:5px!important;touch-action:none}
body nav>button{position:relative;z-index:1}
html body nav button[data-t="chat"],html body nav button.on{background:none!important}
html body nav>button{box-shadow:none!important;outline:none!important;-webkit-tap-highlight-color:transparent}
html body:not(.home) nav button[data-t="chat"],html body:has(#set.on) nav button[data-t="chat"]{color:#9aa0ad!important}
#lens{position:absolute;top:4px;bottom:4px;left:0;width:0;border-radius:34px;background:#ffffff26;box-shadow:inset 0 0 12px #ffffff30;pointer-events:none;transition:transform .28s cubic-bezier(.3,1.35,.5,1),width .28s,scale .18s}
#lens.drag{scale:1.12 1.25;background:#ffffff1c;box-shadow:inset 3px 0 8px #25f4eeaa,inset -3px 0 8px #fe2c55aa,0 0 0 1px #ffffff80;transition:scale .18s}
`;
document.head.append(css);

const nav=document.querySelector('nav');
/* নাম উপরে, হেডারের ঠিক নিচে */
const name=document.querySelector('#hero p'),tiles=document.querySelector('.tiles');
if(name&&tiles){name.id='rsname';tiles.before(name)}
/* স্ক্রিন শেয়ার নিচে বাম কোণায় */
const scr=document.getElementById('scr');if(scr)document.body.append(scr);

/* ভিডিওর মতো স্লাইডিং গ্লাস লেন্স */
const lens=document.createElement('span');lens.id='lens';nav.prepend(lens);
const tabs=()=>[...nav.querySelectorAll(':scope>button')].filter(b=>b.offsetWidth);
const active=()=>document.getElementById('set').classList.contains('on')?document.getElementById('navset'):nav.querySelector(document.body.classList.contains('home')?'[data-t="chat"]':'[data-t="chat2"]');
const put=(x,w)=>{lens.style.width=w+'px';lens.style.transform=`translateX(${x}px)`};
function sync(){const b=active();if(nav.offsetHeight)document.body.style.setProperty('--navh',nav.offsetHeight+22+'px');if(b?.offsetWidth)put(b.offsetLeft,b.offsetWidth)}
const watch=new MutationObserver(()=>requestAnimationFrame(sync));
[document.body,...document.querySelectorAll('section')].forEach(e=>watch.observe(e,{attributes:true,attributeFilter:['class']}));
new ResizeObserver(sync).observe(nav);

let sx=null,moved=false;
const near=x=>{const l=nav.getBoundingClientRect().left;return tabs().reduce((a,b)=>Math.abs(b.offsetLeft+b.offsetWidth/2+l-x)<Math.abs(a.offsetLeft+a.offsetWidth/2+l-x)?b:a)};
nav.addEventListener('pointerdown',e=>{sx=e.clientX;moved=false});
nav.addEventListener('pointermove',e=>{if(sx===null)return;if(Math.abs(e.clientX-sx)>10)moved=true;if(!moved)return;
 const r=nav.getBoundingClientRect(),w=lens.offsetWidth;lens.classList.add('drag');
 put(Math.max(0,Math.min(r.width-w,e.clientX-r.left-w/2)),w)});
const up=e=>{if(sx===null)return;sx=null;lens.classList.remove('drag');if(moved&&e.type==='pointerup')near(e.clientX).click();setTimeout(sync,30)};
nav.addEventListener('pointerup',up);nav.addEventListener('pointercancel',up);
sync();
})();
