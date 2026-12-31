// RS AI: একক থিম ম্যানেজার + হোমের অ্যানিমেটেড অর্ব
(()=>{
const D=document,H=D.documentElement;
D.head.append(Object.assign(D.createElement('style'),{textContent:`
html.rs-light,html.rs-light body{background:#f3f5fc!important;color:#14162b;color-scheme:light}
html.rs-light body{--bg:#f3f5fc;--card:#fff;--line:#cfd4ea;--tx:#14162b;background-image:none!important}
html.rs-amoled body:not(.home){--bg:#000;--card:#000;background:#000!important}
html.rs-light [data-s]{background:#fff!important;border-color:#cfd4ea!important}
html.rs-light [data-t2]{color:#14162b!important;-webkit-text-fill-color:#14162b!important}
html.rs-light input::placeholder,html.rs-light textarea::placeholder{color:#666c85!important}
html.rs-amoled body:not(.home) [data-s]{background:#000!important}
html.rs-light #key{background:#f3f5fc!important}
#globe{display:block;margin:auto;width:auto!important;max-width:88%;max-height:34vh;aspect-ratio:1;border-radius:50%;transition:filter .3s,transform .3s}
body[data-vs=listen] #globe{filter:drop-shadow(0 0 22px #19e3ff);transform:scale(1.05)}
body[data-vs=busy] #globe{animation:rsP 1.1s linear infinite}
body[data-vs=talk] #globe{animation:rsT .7s ease-in-out infinite alternate}
@keyframes rsP{50%{filter:drop-shadow(0 0 24px #8b5cff) hue-rotate(60deg)}}
@keyframes rsT{to{filter:drop-shadow(0 0 28px #3b82ff);transform:scale(1.07)}}
@media(prefers-reduced-motion:reduce){#globe{animation:none!important}}`}));
const rgb=s=>(s.match(/[\d.]+/g)||[]).map(Number);
const neutral=([r,g,b])=>Math.max(r,g,b)-Math.min(r,g,b)<60;
function paint(){
  const all=[...D.body.querySelectorAll('*:not(script,style,canvas,img,video)')];
  all.forEach(e=>{e.removeAttribute('data-s');e.removeAttribute('data-t2')});
  const light=H.classList.contains('rs-light');
  if(!light&&!H.classList.contains('rs-amoled'))return;
  const marks=all.map(e=>{const c=getComputedStyle(e),b=rgb(c.backgroundColor),f=rgb(c.color);
    const dark=b.length&&(b[3]??1)>.5&&neutral(b)&&Math.max(...b.slice(0,3))<90;
    const glass=light&&((b[3]??1)<=.5&&b[3]>0&&neutral(b)||/gradient/.test(c.backgroundImage)&&e.matches('header,nav,#set,#chat,main,section'));
    const pale=light&&neutral(f)&&(f[0]+f[1]+f[2])/3>140;
    const stops=(c.backgroundImage.match(/rgba?\([^)]+\)/g)||[]).map(rgb);
    const grad=stops.length&&stops.every(x=>neutral(x)&&Math.max(...x.slice(0,3))<90);
    return[e,dark||glass||grad,pale]});
  marks.forEach(([e,s,t])=>{if(s)e.dataset.s=1;if(t)e.dataset.t2=1});
}
let q=0;const later=()=>{if(!q)q=setTimeout(()=>{q=0;paint()},60)};
new MutationObserver(later).observe(D.body,{subtree:true,childList:true,attributes:true,attributeFilter:['class','open']});
new MutationObserver(later).observe(H,{attributes:true,attributeFilter:['class']});
later();
setInterval(()=>{const c=D.getElementById('mic')?.className,t=D.getElementById('st')?.textContent||'';
  const s=/সংযোগ/.test(t)||(typeof busy!=='undefined'&&busy)?'busy':c==='talk'||c==='listen'?c:'idle';
  if(D.body.dataset.vs!==s)D.body.dataset.vs=s},200);
})();
// সেটিংস: ক্যাটাগরিতে চাপলে খোলে
(()=>{const D=document,set=D.getElementById('set');if(!set)return;
D.head.append(Object.assign(D.createElement('style'),{textContent:`
#set h3{display:flex;justify-content:space-between;align-items:center;min-height:52px;padding:0 16px;margin:10px 0 0;border-radius:16px;border:1px solid #8888aa55;font-size:16px;cursor:pointer}
#set h3::after{content:'›';font-size:24px}#set h3.open::after{transform:rotate(90deg)}
#set h3:not(.open)+*{display:none!important}`}));
set.addEventListener('click',e=>e.target.closest('h3')?.classList.toggle('open'));
setTimeout(()=>{const b=D.getElementById('rsui');if(b)b.before(Object.assign(D.createElement('h3'),{textContent:'ভয়েস মোড ও থিম'}))},1500);
})();
// রঙিন কার্ড ডিজাইন
document.head.append(Object.assign(document.createElement('style'),{textContent:`
#rsk .rsg button,#set h3{color:#fff!important;-webkit-text-fill-color:#fff;border:1px solid #ffffff40!important;background:linear-gradient(145deg,#155e75,#1e2a78)!important;box-shadow:0 6px 18px #0006}
#rsk .rsg button *{color:#fff!important;-webkit-text-fill-color:#fff}
#rsk .rsg button:nth-child(4n+2),#set h3:nth-of-type(4n+2){background:linear-gradient(145deg,#8a5a09,#4a2306)!important}
#rsk .rsg button:nth-child(4n+3),#set h3:nth-of-type(4n+3){background:linear-gradient(145deg,#5b21b6,#2a1259)!important}
#rsk .rsg button:nth-child(4n),#set h3:nth-of-type(4n){background:linear-gradient(145deg,#0f6b45,#063324)!important}`}));
