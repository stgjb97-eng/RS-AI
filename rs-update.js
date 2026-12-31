// RS AI update: home background, nav icons, modes, call screen, torch, alarm, photo, map, music
(()=>{
const css=document.createElement('style');
css.textContent=`
body.home{background:#000 url(home-bg.jpg) center/cover fixed!important}
body.home header,body.home main,body.home section,body.home #hero,body.home #bar,body.home #st{background-color:transparent!important}
body nav [data-t="chat"],body nav #navset{font-size:0!important;display:flex!important;flex-direction:column;align-items:center;justify-content:center;gap:3px}
body nav [data-t="chat"]>*,body nav #navset>*{display:none!important}
body nav [data-t="chat"]::before,body nav #navset::before{content:""!important;display:block;width:28px;height:28px;background:url(icon-home.png?v=2) center/contain no-repeat!important;-webkit-mask:none!important;mask:none!important}
body nav [data-t="chat"]::after{content:"হোম";font-size:11px}
body nav #navset::before{width:28px;height:28px;background-image:url(icon-settings.png?v=2)!important}
body nav #navset::after{content:none!important}
#modes{display:none;gap:8px;justify-content:center;padding:6px 8px}
body.home:not(.typing) #modes{display:flex}
#modes button{border:1px solid #ffffff33;background:#ffffff14;color:#fff;border-radius:20px;padding:8px 14px;font-size:13px}
#modes button.sel{background:#fff;color:#000}
#call,#snap{position:fixed;inset:0;z-index:40;display:none;flex-direction:column;align-items:center;justify-content:space-around;color:#fff}
#call{background:linear-gradient(160deg,#4a0d4f,#b0245f)}
#call .h{width:160px;height:160px;border-radius:50%;background:#ffffff22;display:grid;place-items:center;font-size:72px;animation:rsp 1.4s infinite}
@keyframes rsp{50%{transform:scale(1.08)}}
#call button{width:72px;height:72px;border-radius:50%;border:0;background:#e11d48;color:#fff;font-size:15px}
#snap{background:#000}#snap video{width:100%;max-height:70%}#snap b{font-size:64px}`;
css.textContent+=`
html body .tiles{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
html body .tiles>button,html body .tiles #scr{position:static!important;display:flex!important;flex-direction:column;align-items:center;justify-content:center;gap:4px;width:100%!important;min-width:0;height:84px!important;margin:0!important;padding:4px!important;font-size:12px!important;line-height:1.25;text-align:center}
html body .tiles #scr{border:2px solid #4da3ff!important;border-radius:22px;background:#ffffff14;color:#fff}`;
document.head.append(css);
// screen share: first tile; turns the mic on by itself
function placeShare(){const s=document.getElementById('scr'),t=document.querySelector('.tiles');if(!s||!t)return;
 t.prepend(s);const old=s.onclick;
 s.onclick=()=>{if(/বন্ধ/.test(s.textContent))return old();
  const m=document.getElementById('mic');if(!m.className)m.click();
  setTimeout(()=>{if(m.className)Android.shareScreen()},600)}}
if(document.readyState==='complete')placeShare();else addEventListener('load',placeShare);
const el=(id,html)=>{const d=document.createElement('div');d.id=id;d.innerHTML=html;return d};
const get=id=>document.getElementById(id);

// modes
const MODES={assistant:['সহকারী',''],partner:['সঙ্গী',' তুমি এখন যত্নশীল সঙ্গী: নরম, আন্তরিক, দিনের খবর নাও।'],zen:['শান্ত',' তুমি এখন শান্ত মোডে: ধীরে, অল্প কথায়, মন শান্ত করার মতো করে বলো।'],hype:['উৎসাহ',' তুমি এখন উৎসাহ মোডে: প্রাণবন্ত, জোশ দিয়ে, সাহস দিয়ে কথা বলো।']};
let mode='assistant';try{mode=localStorage.getItem('rsmode')||mode}catch(e){}
if(!MODES[mode])mode='assistant';
const base=window.persona;
window.persona=()=>(base?base():'')+MODES[mode][1];
const bar=el('modes','');
for(const k in MODES){const b=document.createElement('button');b.textContent=MODES[k][0];b.className=k===mode?'sel':'';
 b.onclick=()=>{mode=k;try{localStorage.setItem('rsmode',k)}catch(e){}
  [...bar.children].forEach(c=>c.classList.toggle('sel',c===b));window.rsStop?.()};
 bar.append(b)}
const cb=document.createElement('button');cb.textContent='কল';cb.onclick=()=>call();bar.append(cb);
(document.querySelector('nav')).before(bar);

// call screen
const cs=el('call','<h2>RS AI</h2><div class="h">♥</div><p id="ct">0:00</p><button>শেষ</button>');document.body.append(cs);
let tick=0;
function call(){let t=0;clearInterval(tick);cs.style.display='flex';get('ct').textContent='0:00';
 tick=setInterval(()=>{t++;get('ct').textContent=Math.floor(t/60)+':'+String(t%60).padStart(2,'0')},1000);
 const m=get('mic');if(m&&!/listen|talk/.test(m.className))m.click()}
cs.querySelector('button').onclick=()=>{clearInterval(tick);cs.style.display='none';window.rsStop?.()};

// camera photo with 3-2-1
const sn=el('snap','<video autoplay playsinline muted></video><b></b>');document.body.append(sn);
async function photo(front){
 let st;try{st=await navigator.mediaDevices.getUserMedia({video:{facingMode:front?'user':'environment',width:{ideal:1280}}})}catch(e){return 'camera permission denied'}
 const v=sn.querySelector('video'),n=sn.querySelector('b');sn.style.display='flex';v.srcObject=st;
 try{for(const c of [3,2,1]){n.textContent=c;await new Promise(r=>setTimeout(r,1000))}
  if(!v.videoWidth)return 'camera not ready';
  const k=document.createElement('canvas');k.width=v.videoWidth;k.height=v.videoHeight;k.getContext('2d').drawImage(v,0,0);
  return window.Android?.saveImage?'photo result: '+Android.saveImage(k.toDataURL('image/jpeg',.92)):'saving needs the app'
 }finally{st.getTracks().forEach(t=>t.stop());sn.style.display='none';n.textContent=''}}

const open=u=>window.Android?.openLink?(Android.openLink(u),'opened'):(window.open(u,'_blank'),'opened');
window.rsX={
 torch:a=>window.Android?.torch?(Android.torch(a.on===true)?'done':'failed'):'needs the app',
 set_alarm:a=>{const h=Number(a.hour),m=Number(a.minute||0);
  if(!Number.isInteger(h)||h<0||h>23||!Number.isInteger(m)||m<0||m>59)return 'invalid time';
  return window.Android?.alarm?(Android.alarm(h,m)?'alarm set':'failed'):'needs the app'},
 take_photo:a=>photo(a.front===true),
 set_home:a=>{const t=(a.address||'').trim();if(!t)return 'ask for the home address';localStorage.setItem('rshome',t);return 'home saved'},
 navigate:a=>{let p=(a.place||'').trim();if(/^(home|বাসা|বাড়ি|ঘর)$/i.test(p)){p=localStorage.getItem('rshome');if(!p)return 'home address not saved yet, ask the user for it and call set_home'}
  return open('https://www.google.com/maps/dir/?api=1&dir_action=navigate&destination='+encodeURIComponent(p))},
 play_music:a=>window.Android?.playSong?Android.playSong(a.query||''):open('https://www.youtube.com/results?search_query='+encodeURIComponent(a.query||'')),
 voice_message:a=>window.Android?.voiceMessage?Android.voiceMessage(a.text||''):'needs the new APK',
 start_call:()=>{setTimeout(call);return 'call screen open'}
};
const S={type:'STRING'},B={type:'BOOLEAN'},I={type:'INTEGER'};
const d=(name,description,properties={},required=[])=>({name,description,parameters:{type:'OBJECT',properties,required}});
window.rsXT=[
 d('torch','Turn the phone flashlight on or off',{on:B},['on']),
 d('set_alarm','Set a phone alarm, 24-hour time',{hour:I,minute:I},['hour','minute']),
 d('take_photo','Take a photo after a 3 second countdown',{front:B}),
 d('navigate','Start Google Maps navigation. Use place "home" for the way home',{place:S},['place']),
 d('set_home','Save the home address the user tells you',{address:S},['address']),
 d('voice_message','Speak the text into an audio file and open WhatsApp to send it. The user picks the chat, or use phone_tap',{text:S},['text']),
 d('play_music','Play a song, singer or playlist',{query:S},['query']),
 d('start_call','Open the call screen to talk like a phone call')
];
})();
