(()=>{
const css=document.createElement('style');css.textContent=`
/* হোম */
#home #inst{background:#e9b93e;color:#1b1200;border:2px solid #e9b93e;border-radius:8px;min-height:52px;padding:8px 18px;font-weight:700}
#home #set{background:#fff;color:#111;border-color:#fff}
/* ঘাট */
#port.show{display:flex;flex-direction:column;flex-wrap:nowrap;gap:6px;overflow:hidden;background:url(home-scene.jpg) center/cover}
#port>*{flex:none}
#port.more{overflow:auto;background:linear-gradient(#0008,#000c),url(home-scene.jpg) center/cover}
#mtop{display:flex;gap:6px;align-items:stretch;overflow-x:auto}
#mtop>*{flex:none;font-size:13px;border-radius:9px;background:#111c26d9;color:#fff;padding:5px 12px;text-align:center}
#mtop .name{background:#fff;color:#b3122a;border:3px double #b3122a;text-align:left;font-weight:800}
#mtop .name small{display:block;color:#222}
#mtop .gold{background:#e9b93e;color:#1b1200;font-weight:700;margin:0}
#mtop .back{align-self:stretch}
#port #mbottom #rt{display:none}
#pauseResume{background:#b3122a!important}
#mchips button.on{background:#13807a;border-color:#e9b93e}
#mtop .name{font-size:17px}#mtop .name small{font-size:11px}
#mtop #mpz{margin-left:auto;font-size:18px;min-width:44px}
#mgap{flex:1 0 0!important;min-height:0}
#mchips{display:flex;gap:6px;overflow-x:auto}
#mchips button{flex:none;border-radius:30px;background:#111c26d9;font-size:13px}
#mbottom{display:flex;gap:8px;align-items:stretch}
#port #mbottom #dst{display:flex;flex-wrap:nowrap;flex:1;min-width:0;overflow-x:auto;max-width:none;width:auto;gap:7px}
#port #mbottom #dst button{flex:0 0 140px;background:#f6f4ea;color:#b3122a;font-size:17px;border:2px solid #f6f4ea;outline:0}
#port #mbottom #dst small{display:block;color:#14663f;font-size:12px}
#port #mbottom #dst button.on{background:#13807a;color:#fff;border-color:#e9b93e}
#port #mbottom #dst button.on small{color:#fff}
#port #mbottom #go{width:110px;flex:none;background:#b3122a;color:#fff;font-size:24px;border:3px solid #e0485a}
#mmore{display:none;flex-direction:column;gap:8px;background:#071521ee;border-radius:12px;padding:10px}
#port.more #mmore{display:flex}
#port.more #mgap{display:none}
/* বিরতি */
#pauseRestart{display:none}
/* গেমের ভেতরের বাটন: এক লাইনে, লেখা নিচে */
#game>.h.row{flex-wrap:nowrap!important;left:60px!important;right:8px!important;justify-content:flex-end;max-width:none!important}
#game>.h.row>*{flex:0 1 auto}
#game>.h.row button{min-width:40px!important;padding:0 7px!important;font-size:10px!important}
#topStats,#m2{display:none!important}
#game #info{left:8px!important;top:54px!important;font-size:11px;line-height:1.35;max-width:38vw;padding:5px 9px}
#game #map{top:136px!important;width:72px!important;height:72px!important}
#pauseScreen .pause-head{justify-content:center;flex-direction:column-reverse}
#pauseScreen .pause-head span{font-size:0}
#pauseScreen .pause-head span:after{content:'Game paused';font-size:13px;font-weight:400}
#pauseSettings{background:#fff!important;color:#111}
#pauseQuit{grid-column:1/-1}
`;document.head.append(css);

const q=id=>document.getElementById(id);
const make=(tag,id,html)=>{const e=document.createElement(tag);if(id)e.id=id;e.innerHTML=html||'';return e};
const port=q('port');

const inst=make('button','inst','⤓ Install game');inst.onclick=install;
q('set').before(inst);

const top=make('div','mtop'),gap=make('div','mgap'),chips=make('div','mchips'),bottom=make('div','mbottom'),more=make('div','mmore');
const name=make('div');name.className='name';
const cash=make('div'),fuel=make('button'),hull=make('button');
const change=q('bg');change.className='gold';change.innerHTML='<small>লঞ্চ, রং, নাম, হর্ন</small><br>লঞ্চ পরিবর্তন';
const map=make('button','', 'Map');map.onclick=()=>openMap();
const back=port.querySelector('.back');back.textContent='←';
fuel.onclick=hull.onclick=()=>q('br').click();
const snd=make('button'),pz=make('button','mpz','❚❚');
snd.onclick=()=>{S.sound=!S.sound;keep();draw()};
pz.setAttribute('aria-label','মেনু');pz.onclick=()=>q('set').click();
top.append(back,name,cash,fuel,hull,snd,change,q('bw'),map,pz);

const moreBtn=make('button','','আরও');
moreBtn.onclick=()=>{port.classList.toggle('more');port.scrollTop=0};
const day=make('button','','☀️ দিনের ট্রিপ'),nt=make('button','','🌙 রাতের ট্রিপ');
day.onclick=()=>{night=0;menu();draw()};nt.onclick=()=>{night=1;menu();draw()};
q('bt').style.display='none';
chips.append(day,nt,moreBtn,q('bro'));

const from=q('from');
const extra=make('div');extra.className='row';
extra.append(q('bn'),q('bc'),q('bh'),q('bu'),q('br'));
more.append(make('b','','যাত্রার শুরু'),from,extra,q('ln'),q('stat'));

q('go').textContent='Go';
bottom.append(q('dst'),q('go'));

[...port.children].forEach(e=>e.style.display='none');
port.append(top,gap,chips,more,bottom);
q('bt').style.display='none';

const obs=new MutationObserver(()=>draw());
const watch=()=>obs.observe(q('dst'),{childList:true});
function draw(){
  obs.disconnect();
  name.innerHTML=placeName(origin)+'<small>'+L[P.cur].n+'</small>';
  cash.innerHTML='<small>Cash</small><br><b>'+tk(P.cash)+'</b>';
  fuel.innerHTML='<small>Fuel</small><br><b>'+Math.round(P.fuel)+'%</b>';
  hull.innerHTML='<small>Hull</small><br><b>'+Math.round(P.hp)+'%</b>';
  snd.innerHTML='<small>Sound</small><br><b>'+(S.sound?'On':'Off')+'</b>';
  day.classList.toggle('on',!night);nt.classList.toggle('on',!!night);
  [...q('dst').children].forEach((b,i)=>{
    const r=routeFor(origin,i+1);
    b.innerHTML='<b>'+D[i][0]+'</b><small>'+(r.length&&origin!==i+1
      ?'up to '+tk(fare(i))+'<br>'+(rlen(i)||D[i][1]).toFixed(0)+' km':'রুট নেই')+'</small>';
  });
  watch();
}
watch();

/* বিরতি মেনুতে Leaderboard */
const pause=q('pauseScreen');
function addBoard(){
  const row=pause.querySelector('.pause-actions');
  if(!row||q('pauseBoard'))return;
  const b=make('button','pauseBoard','Leaderboard');
  b.onclick=()=>say((P.best||[]).map((t,i)=>(i+1)+'. '+t[0]+' · '+tk(t[1])).join(' | ')||'এখনো কোনো ট্রিপ নেই।');
  q('pauseQuit').before(b);
}
new MutationObserver(addBoard).observe(pause,{childList:true,subtree:true});
addBoard();
})();

/* ===== খেলার স্ক্রিন (800×360 নকশা) ===== */
(()=>{
const q=id=>document.getElementById(id),mk=(t,id,h,p)=>{const e=document.createElement(t);e.id=id;e.innerHTML=h||'';(p||q('game')).append(e);return e};
const u=n=>`calc(var(--u)*${n})`,box=(l,t,w,h)=>`${l};${t};width:${u(w)};height:${u(h)}`;
const L_=n=>'left:'+u(n),R_=n=>'right:'+u(800-n),T_=n=>'top:'+u(n),B_=n=>'bottom:'+u(360-n);
const at=(s,css)=>'#game '+s+'{position:absolute!important;margin:0!important;'+css.replace(/;/g,'!important;')+'!important}';
const css=document.createElement('style');css.textContent=`
#game{--u:min(.125vw,.27778vh)}
#game>.h.row,#bk,#info,#topStats,#m2,#mark~img#lever{display:none!important}
.gl{background:#141c22b8!important;border:1px solid #ffffff22!important;color:#fff;border-radius:${u(14)}!important;padding:0!important;box-sizing:border-box}
${at('#map',box(L_(50),T_(14),93,93)+';border-radius:50%;border:'+u(2)+' solid #ddd;z-index:2')}
${at('#trip',box(L_(160),T_(11),180,92))}
#trip{font-size:${u(12)};line-height:1.3;pointer-events:none}#trip *{position:absolute;white-space:nowrap}
#trip .a{left:${u(13)};top:${u(7)};color:#bfc6cc}#trip .n{left:${u(13)};top:${u(24)};font-size:${u(17)};font-weight:800}
#trip .t{left:${u(13)};right:${u(13)};top:${u(56)};height:${u(5)};background:#ffffff35;border-radius:9px}#trip i{left:0;top:0;bottom:0;background:#4fd1b5;border-radius:9px}
#trip .c{left:${u(13)};top:${u(69)};font-weight:700}#trip .l{right:${u(13)};top:${u(69)};font-weight:700}
${at('#clk',box(R_(727),T_(13),175,49))}
#clk{display:flex;align-items:center;justify-content:space-evenly;font-weight:800;font-size:${u(14)}}#clk b{color:#ffc84a}
${at('#gp',box(R_(787),T_(13),48,49)+';font-size:'+u(20))}
#tools{position:absolute;right:${u(13)};top:${u(71)};display:flex;gap:${u(8)};z-index:3}
#tools button{width:${u(45)};height:${u(45)};display:flex;align-items:center;justify-content:center}
#tools button.on{border-color:#ffc84a!important;color:#ffc84a}
#tools svg{width:${u(22)};height:${u(22)};fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
${at('#wh',box(L_(52),B_(348),150,150)+';filter:none;mix-blend-mode:normal')}
${at('#horn',box(R_(650),B_(348),77,77)+';border-radius:50%;background:#c9252f;border:'+u(2)+' solid #ff7b84;color:#fff;font-size:'+u(14)+';font-weight:800;z-index:3;padding:0')}
${at('#ah',box(R_(650),B_(260),77,52)+';color:#ffd27a;font-weight:800;font-size:'+u(13)+';z-index:3')}
${at('#spd',box('left:calc(50% - '+u(80)+')',B_(354),160,30))}
#spd{text-align:center;font-size:${u(11)};line-height:${u(24)};white-space:nowrap;pointer-events:none}#spd b{font-size:${u(17)}}
#spd .t{position:absolute;left:${u(12)};right:${u(12)};bottom:${u(3)};height:${u(2)};background:#ffffff55}#spd i{position:absolute;top:${u(-2)};width:${u(5)};height:${u(5)};border-radius:50%;background:#fff;transform:translateX(-50%)}
#nav{position:absolute;left:50%;top:${u(66)};transform:translateX(-50%);text-align:center;color:#fff;font-weight:800;font-size:${u(12)};text-shadow:0 1px 4px #000;pointer-events:none}
#nav div{font-size:${u(30)};color:#f0b83c;line-height:1}
#game #msg{top:${u(138)}!important}
#game{--gh:${u(252)}}
#game #gear{height:var(--gh)!important;width:calc(var(--gh)*.5751)!important;max-width:none!important;max-height:none!important;right:${u(3)}!important;bottom:${u(2)}!important;filter:none!important;isolation:auto;cursor:pointer}
#game #gear img{mix-blend-mode:normal}
#stem{position:absolute;left:30.5%;width:5%;border-radius:9px;background:linear-gradient(90deg,#666,#fff,#777);top:calc(min(var(--k,49),49)*1%);height:calc(max(var(--k,49) - 49,49 - var(--k,49))*1%);pointer-events:none}
#pivot{position:absolute;left:27%;width:12%;aspect-ratio:1;top:49%;transform:translateY(-50%);border-radius:50%;background:radial-gradient(#fff,#b8902f 45%,#3a2c0a);pointer-events:none}
#game #gear #knob{position:absolute!important;inset:auto;right:auto;bottom:auto;left:11%!important;width:44%!important;height:auto!important;top:calc(var(--k,49)*1%);transform:translateY(-50%);transition:top .14s}
#game #mark{left:37%;width:36.5%;height:5.6%}
`;document.head.append(css);

const gear=q('gear');gear.querySelector('img:not(#lever)').src='gear2.webp';q('lever').style.display='none';
const stem=mk('div','stem','',gear),piv=mk('div','pivot','',gear),knob=mk('img','knob','',gear);knob.src='knob.webp';knob.alt='';

const spokes=[0,45,90,135,180,225,270,315].map(a=>`<path d="M100 100V8" transform="rotate(${a} 100 100)" stroke="${a?'#dfe6ec':'#ffc23e'}" stroke-width="9" stroke-linecap="round"/>`).join('');
q('wh').src='data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><circle cx="100" cy="100" r="68" fill="none" stroke="#22303c" stroke-width="18"/><circle cx="100" cy="100" r="68" fill="none" stroke="#aab4bd" stroke-width="2"/>${spokes}<circle cx="100" cy="100" r="18" fill="#17222c" stroke="#ffc23e" stroke-width="6"/></svg>`);

const trip=mk('div','trip'),clk=mk('div','clk'),gp=mk('button','gp','❚❚'),tools=mk('div','tools'),spd=mk('div','spd'),nav=mk('div','nav');
trip.className=clk.className=gp.className=spd.className='gl';
trip.innerHTML='<span class="a"></span><span class="n"></span><span class="t"><i></i></span><span class="c"></span><span class="l"></span>';
spd.innerHTML='<span></span><div class="t"><i></i></div>';
gp.onclick=()=>q('pa').click();gp.setAttribute('aria-label','বিরতি');
const ic={dn:'<path d="M20 14A8 8 0 1 1 10 4a7 7 0 0 0 10 10z" fill="currentColor"/>',
 cam:'<path d="M3 8h4l2-3h6l2 3h4v11H3z"/><circle cx="12" cy="13" r="3.5"/>',
 ap:'<circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/><path d="M12 2v8M12 14v8M2 12h8M14 12h8M5 5l5.5 5.5M13.5 13.5 19 19M19 5l-5.5 5.5M10.500 13.500 5 19"/>',
 ff:'<path d="M3 6l8 6-8 6zM13 6l8 6-8 6z"/>',
 lt:'<path d="M12 6h2c4 0 7 2.5 7 6s-3 6-7 6h-2zM8 8 3 6M8 12H3M8 16l-5 2"/>',
 full:'<path d="M9 3v6H3M15 3v6h6M9 21v-6H3M15 21v-6h6"/>'};
const label={dn:'দিন/রাত',cam:'ক্যামেরা',ap:'অটো পাইলট',ff:'দ্রুত',lt:'সার্চলাইট',full:'ফুল স্ক্রিন'},tb={};
for(const k in ic){const b=mk('button',k+'2',`<svg viewBox="0 0 24 24">${ic[k]}</svg>`,tools);b.className='gl';b.setAttribute('aria-label',label[k]);tb[k]=b;
 b.onclick=()=>k=='full'?toggleFull():q(k).click()}

/* নিজের হর্ন */
let own=null;try{own=localStorage.lkhorn||null}catch(e){}
const ah=mk('button','ah','+ Add horn'),file=mk('input','hf');ah.className='gl';file.type='file';file.accept='audio/*';file.hidden=true;
ah.onclick=()=>file.click();
file.onchange=()=>{const f=file.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{own=r.result;try{localStorage.lkhorn=own;say('হর্ন যোগ হয়েছে')}catch(e){say('হর্ন যোগ হয়েছে (ফাইল বড়, তাই অ্যাপ বন্ধ করলে থাকবে না)')}};r.readAsDataURL(f)};
const hb=q('horn'),old=hb.onclick;hb.textContent='Horn';let snd;
hb.onclick=e=>{if(own&&S.sound){if(snd)snd.pause();snd=new Audio(own);snd.volume=S.soundVolume??.75;snd.play().catch(()=>{})}else old.call(hb,e)};

let cur=null,total=1;
setInterval(()=>{if(!G||!document.body.classList.contains('play'))return;
 const left=remain()/13;if(cur!==G){cur=G;total=Math.max(left,.1)}
 const done=Math.max(0,total-left),s=trip.children;
 s[0].textContent='Going to  '+(G.pax|0)+' / '+L[P.cur].c+' aboard';s[1].textContent=D[dest][0];
 s[2].firstChild.style.width=Math.min(100,done/total*100)+'%';s[3].textContent=done.toFixed(1)+' km covered';s[4].textContent=Math.round(left)+' km left';
 const m=(540+Math.floor(G.t))%1440;
 clk.innerHTML=`<span>${G.lt&&G.vn==1||night?'🌙':'☀️'}</span><span>${String(m/60|0).padStart(2,'0')}:${String(m%60).padStart(2,'0')}</span><b>${tk(P.cash)}</b>`;
 const deg=((-G.h*180/Math.PI)%360+360)%360;
 spd.firstChild.innerHTML=`<b>${(Math.abs(G.v)/2).toFixed(1)}</b> knots ${G.v<-.05?'astern':'ahead'} &nbsp; ${Math.round(deg)%360}° ${['N','NE','E','SE','S','SW','W','NW'][Math.round(deg/45)%8]}`;
 spd.querySelector('i').style.left=(50+G.r*48)+'%';
 tb.ap.classList.toggle('on',!!G.ap);tb.ff.classList.toggle('on',G.ff>1);tb.lt.classList.toggle('on',!!G.lt);
 const r=activeRoute,i=Math.min(G.wp||1,r.length-1);
 // অটো পাইলট বন্ধ থাকলেও পরের রুট-বিন্দুতে পৌঁছালে এগিয়ে যায়
 if(!G.ap&&i<r.length-1&&Math.hypot(N[r[i]][0]-G.x,N[r[i]][1]-G.z)<110)G.wp=i+1;
 const n=i<r.length-1?N[r[i]]:W3[dest+1];let d=Math.atan2(n[0]-G.x,n[1]-G.z)-G.h;d=Math.atan2(Math.sin(d),Math.cos(d));
 nav.innerHTML=`<div style="transform:rotate(${-90-d*180/Math.PI}deg)">➤</div>`+(Math.abs(d)<.2?'সোজা চলুন':d>0?'বামে ঘোরান':'ডানে ঘোরান');
},200);
})();
