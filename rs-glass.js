/* RS AI: Settings + RS Skill গ্লাস থিম, মাইক ফ্লোটিং বল */
(()=>{
const D=document,css=D.createElement('style');
const S='html body #set',K='html body .rsg-skill';
css.textContent=`
/* "অ্যাপ সাজান" সরানো (চ্যাট মুছুন থাকবে) */
.rsg-gone,#set #s_name,#set #s_sys,#set #s_color,#set label:has(+#s_name),#set label:has(+#s_sys),#set label:has(+#s_color),#set #save{display:none!important}

/* গ্লাস থিম: লেআউট অপরিবর্তিত */
html body:has(#set.on),html body:has(#set.on) #set,${K}{background:radial-gradient(circle at 12% 15%,#1fb6ff30,transparent 45%),radial-gradient(circle at 90% 70%,#22e5ff22,transparent 45%),#05070d!important}
${S} .card,${S} input:not([type=checkbox]):not([type=file]),${S} textarea,${K} button{
background:linear-gradient(135deg,#ffffff17,#ffffff08)!important;border:1px solid #6fdcff40!important;
box-shadow:inset 0 1px 0 #ffffff24,0 0 14px #1fc8ff1f!important;backdrop-filter:blur(14px) saturate(150%);-webkit-backdrop-filter:blur(14px) saturate(150%)}
${S} .card label,${S} .card button{background:transparent!important;box-shadow:none!important;border-color:#6fdcff1f!important}

/* বল: রেফারেন্সের মাপ (৪০px, রিংসহ ৫৪px) */
html body>#orb{position:fixed;z-index:9999;display:flex;align-items:center;justify-content:center;transform:none;touch-action:none;width:40px;height:40px;gap:2px;margin:0;background:radial-gradient(circle at 35% 30%,#bff6ff,var(--c) 38%,#06307a);box-shadow:0 0 12px var(--c);
transition:left 2.6s ease-in-out,top 2.6s ease-in-out,opacity .2s}
html body>#orb.drag{transition:none}
html body:not(.rsg-live)>#orb{opacity:0;visibility:hidden;pointer-events:none}
html body>#orb b{width:2px;max-height:18px}
html body>#orb s{inset:-7px;border-width:1px}
html body>#orb::before,html body>#orb::after{content:"";position:absolute;inset:-7px;border-radius:50%;border:1px solid var(--c);pointer-events:none;
background:radial-gradient(circle 3px at 50% 0,#fff 90%,transparent);animation:rsg-orbit 3s linear infinite}
html body>#orb::after{transform-origin:50% 50%;animation-duration:4.5s;animation-direction:reverse}
@keyframes rsg-orbit{from{transform:rotate(0) scaleY(.82) rotate(0)}to{transform:rotate(360deg) scaleY(.82) rotate(360deg)}}
@media(prefers-reduced-motion:reduce){html body>#orb{transition:none}html body>#orb::before,html body>#orb::after{animation:none}}`;
D.head.append(css);

let hold=0,next=0,was=false;
const orb=()=>D.querySelector('body>#orb');
D.addEventListener('pointerdown',e=>{const o=orb();if(o&&o.contains(e.target)){const r=o.getBoundingClientRect();o.style.left=r.left+'px';o.style.top=r.top+'px';o.style.right=o.style.bottom='auto';o.classList.add('drag');hold=Infinity}},true);
const release=()=>{const o=orb();if(o?.classList.contains('drag')){o.classList.remove('drag');hold=Date.now()+5000}};
D.addEventListener('pointerup',release,true);D.addEventListener('pointercancel',release,true);

/* হেডার ও নিচের বারের মাঝখানে চারদিকে ভাসবে */
function wander(o){
 const top=(D.querySelector('body>header')?.getBoundingClientRect().bottom||70)+12;
 const nav=D.querySelector('nav')?.getBoundingClientRect(),bottom=(nav?.height?nav.top:innerHeight)-60;
 o.style.left=10+Math.random()*Math.max(0,innerWidth-60)+'px';
 o.style.top=top+Math.random()*Math.max(0,bottom-top)+'px';
 o.style.right=o.style.bottom='auto';
}
function tick(){
 const live=!D.hidden&&/listen|talk/.test(D.getElementById('mic')?.className||''),o=orb(),now=Date.now();
 D.body.classList.toggle('rsg-live',live);
 if(o&&live&&now>hold&&(!was||now>next)){wander(o);next=now+2800}
 was=live;
 D.querySelectorAll('#set h3').forEach(h=>{if(h.textContent.trim()==='অ্যাপ সাজান')h.classList.add('rsg-gone')});
 /* RS Skill পেজ খোলা থাকলে চিহ্নিত করা */
 const t=[...D.querySelectorAll('body h1,body h2,body h3,body b,body span,body div')].find(e=>!e.children.length&&/^(⭐ )?RS Skill$/.test(e.textContent.trim()));
 for(let p=t;p&&p!==D.body;p=p.parentElement)if(getComputedStyle(p).position==='fixed'){p.classList.add('rsg-skill');break}
}
setInterval(tick,300);D.addEventListener('visibilitychange',tick);
})();
