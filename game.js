function ask(msg,input,only){return new Promise(done=>{const d=document.createElement('dialog');d.style.cssText='margin:auto;border:2px solid #f4b62c;border-radius:14px;background:#0b2947;color:#fff;padding:16px;max-width:80vw;text-align:center';const p=document.createElement('p');p.textContent=msg;d.append(p);let f;if(input){f=document.createElement('input');f.style.cssText='display:block;margin:10px auto;padding:8px;font:inherit';d.append(f)}
const end=v=>{d.remove();done(v)};for(const [t,v] of only?[['OK',1]]:[['OK',1],['Cancel',0]]){const b=document.createElement('button');b.textContent=t;b.style.margin='10px 6px 0';b.onclick=()=>end(v?(input?f.value:true):false);d.append(b)}d.oncancel=e=>{e.preventDefault();end(false)};document.body.append(d);d.showModal()})}
const say=m=>ask(m,0,1);
const S=Object.assign({sound:true,music:false,anim:true,fps:matchMedia('(pointer:coarse)').matches?30:60,steerSensitivity:1,cameraSensitivity:1,soundVolume:.75,musicVolume:.5},JSON.parse(localStorage.lks||'{}'));

const $=i=>document.getElementById(i),R=Math.random,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),tk=n=>'৳'+Math.round(n).toLocaleString('en-IN');
const names='পদ্মা,মেঘনা,যমুনা,সুরভী,সুন্দরবন,পারাবত,কীর্তনখোলা,গ্রীন লাইন,টিপু,ফারহান,মানামী,অ্যাডভেঞ্চার,তাসরিফ,কর্ণফুলী,রাজহংস,শুভরাজ,প্রিন্স,কুয়াকাটা,রয়্যাল ক্রুজ,লঞ্চ কিং VIP'.split(',');
const L=names.map((n,i)=>({n:'এম.ভি. '+n,p:i==19?10000000:i*i*6000+i*14000,v:9+i*.35,c:150+i*30,d:2+(i>5)+(i>12)}));
const cols=['#f4f4f0','#e8743b','#1fa79a','#c93c4a','#3567c9','#f4b62c'];
const D=[['চাঁদপুর',77,0],['বরিশাল',160,1],['পটুয়াখালী',200,2],['ভোলা',190,3],['হাতিয়া',260,4],['কুয়াকাটা',310,5],['পিরোজপুর',185,6],['বরগুনা',250,7],['কালাইয়া',210,8],['মনপুরা',230,9],['সন্দ্বীপ',280,10],['কক্সবাজার',420,11]];
let P={cash:50000,own:[0],cur:0,col:0,hp:100,fuel:100,up:0,horn:0,nm:{},trips:0,earn:0};
try{Object.assign(P,JSON.parse(localStorage.lk||'{}'))}catch(e){}
const save=()=>{try{localStorage.lk=JSON.stringify(P)}catch(e){}};
let dest=0,origin=0,activeRoute=[],night=0,wx=0,roof=0,G=null;
const art=new Image;art.src='img2.webp';
function boat(x,px,py,s,col,i){const d=L[i].d,w=(100+i*3)*s;x.fillStyle='#0d2341';x.beginPath();x.moveTo(px-w,py-30*s);x.lineTo(px+w,py-30*s);x.lineTo(px+w*.75,py);x.lineTo(px-w*.75,py);x.fill();
for(let k=0;k<d;k++){const q=w*(.95-k*.12),y=py-30*s-(k+1)*30*s;x.fillStyle=col;x.fillRect(px-q,y,q*2,28*s);x.fillStyle=night?'#ffd36a':'#27506f';for(let a=-q+8*s;a<q-12*s;a+=20*s)x.fillRect(px+a,y+7*s,12*s,15*s);x.fillStyle='#f4b62c';x.fillRect(px-q,y,q*2,3*s)}
x.fillRect(px-2*s,py-(d*30+75)*s,4*s,45*s);x.fillStyle='#c93c4a';x.fillRect(px+2*s,py-(d*30+75)*s,28*s,16*s)}
function menu(){activeRoute=routeFor(origin,dest+1);const l=L[P.cur],x=$('pv').getContext('2d');x.clearRect(0,0,420,230);if(P.cur==19)x.drawImage(art,95,0,230,230);else{x.fillStyle='#1b628a';x.fillRect(0,185,420,45);boat(x,210,200,1.2,cols[P.col],P.cur)}
$('cash').textContent=tk(P.cash);$('ln').textContent=`${P.nm[P.cur]||l.n} | ${(l.v+P.up).toFixed(1)} নট | ${l.c} যাত্রী | হাল ${P.hp|0}% | তেল ${P.fuel|0}%`;
$('bt').textContent=night?'🌙 রাতের ট্রিপ':'☀️ দিনের ট্রিপ';$('bw').textContent=['🌤 পরিষ্কার','🌧 বৃষ্টি ভাড়া+২০%','🌫 কুয়াশা ভাড়া+২০%'][wx];$('bro').textContent=roof?'✅ ছাদে যাত্রী +৩০%, ঝুঁকি':'ছাদে যাত্রী নেই';
const from=$('from');if(from){from.innerHTML=Array.from({length:D.length+1},(_,i)=>`<option value="${i}">${placeName(i)}</option>`).join('');from.value=String(origin);from.onchange=()=>{origin=+from.value;if(origin===dest+1)dest=(origin===0?0:origin%D.length);menu()}}
$('dst').innerHTML='';D.forEach((d,i)=>{const b=document.createElement('button');const path=routeFor(origin,i+1);b.className=i==dest?'on':'';b.disabled=!path.length||origin===i+1;b.innerHTML=`<b>${d[0]}</b><br><small>${path.length?(rlen(i)||d[1]).toFixed(0)+' কিমি নদীপথ · '+tk(fare(i)):'সরাসরি রুট নেই'}</small>`;b.onclick=()=>{dest=i;menu()};$('dst').append(b)});
$('stat').textContent=`১২টি সংরক্ষিত Auto Route · ${placeName(origin)} → ${D[dest][0]} · ক্যাপ্টেনের রেকর্ড: ${P.trips} ট্রিপ, মোট আয় ${tk(P.earn)}`;drawRoute();save()}
const fare=i=>D[i][1]*L[P.cur].c*.8*(1+(night&&.15)+(wx&&.2)+(roof&&.3));
function show(id){document.querySelectorAll('.s').forEach(e=>e.classList.toggle('show',e.id==id));$('game').style.display=id=='game'?'block':'none'}
function garage(){$('list').innerHTML='';L.forEach((l,i)=>{const own=P.own.includes(i),e=document.createElement('button');e.className='card'+(i==P.cur?' on':'')+(i==19?' g':'');e.innerHTML=(i==19?`<img src="${art.src}" width="100%">👑 `:'')+`<b>${l.n}</b><br>${l.v.toFixed(1)} নট · ${l.c} জন<br>${own?'কেনা আছে':tk(l.p)}`;
e.onclick=async()=>{if(!own){if(P.cash<l.p)return say('টাকা যথেষ্ট নেই');if(!await ask(l.n+' কিনবেন?'))return;P.cash-=l.p;P.own.push(i)}P.cur=i;save();garage()};$('list').append(e)});show('gar')}
function pay(c){if(P.cash<c){say('দরকার '+tk(c));return 0}P.cash-=c;return 1}
$('bg').onclick=garage;$('back').onclick=()=>{show('port');menu()};
$('bn').onclick=async()=>{const n=await ask('লঞ্চের নাম',1);if(n)P.nm[P.cur]=n.slice(0,24);menu()};
$('bc').onclick=()=>{P.col=(P.col+1)%6;menu()};$('bt').onclick=()=>{night^=1;menu()};$('bw').onclick=()=>{wx=(wx+1)%3;menu()};$('bro').onclick=()=>{roof^=1;menu()};
$('bh').onclick=()=>{P.horn=(P.horn+1)%3;horn();menu()};
$('bu').onclick=async()=>{const c=40000*(P.up+1);if(P.up<6&&await ask('আপগ্রেড '+tk(c))&&pay(c))P.up++;menu()};
$('br').onclick=()=>{const c=(200-P.hp-P.fuel)*150;if(pay(c))P.hp=P.fuel=100;menu()};
let ac;function tone(f,t,v){if(!S.sound)return;ac=ac||new AudioContext;ac.resume();const o=ac.createOscillator(),g=ac.createGain();o.type='sawtooth';o.frequency.value=f;g.gain.value=v*(S.soundVolume??.75);o.connect(g).connect(ac.destination);o.start();o.stop(ac.currentTime+t)}
function horn(){const f=[110,160,220][P.horn];tone(f,1.4,.15);tone(f*1.26,1.4,.1)}
const GN=['FULL','HALF','SLOW','STOP','SLOW','HALF','FULL','ASTERN'],GV=[1,.65,.35,0,-.15,-.3,-.45,-.6];
// throttle lever: only #lever moves. G.g is the single source of truth.
// LY = lever offset per notch, LB = tap row of each fixed label (% of control height)
const LY=[-60,-16,28,72,120,164,208,252],LB=[31.1,39.5,47.6,55.7,65.3,73,80.3,87.3];
const TH=$('gear'),LV=$('lever'),MK=$('mark');let drag=null,pos=3,shown='';
function lever(){const p=drag==null?(G?G.g:3):pos,k=p+'|'+(G?G.g:3);if(k==shown)return;shown=k;
 const i=Math.floor(p),y=LY[i]+((LY[i+1]??LY[i])-LY[i])*(p-i);LV.style.transform=`translateY(${y/1391*100}%)`;LV.style.clipPath=`inset(0 0 ${Math.max(0,(1391-750+y)/1391*100)}% 0)`;MK.style.top=LB[G?G.g:3]+'%'}
function shift(i){G.ap=0;if(i!=G.g){G.g=i;if(navigator.vibrate)navigator.vibrate(i==3?30:12);tone(90,.05,.12)}ui();lever()}
const yAt=e=>{const r=TH.getBoundingClientRect();return(e.clientY-r.top)/r.height*100};
// the notch under the finger is the selected one
function move(e){if(!drag||e.pointerId!=drag.id)return;e.preventDefault();const y=yAt(e);let n=0;LB.forEach((v,i)=>{if(Math.abs(v-y)<Math.abs(LB[n]-y))n=i});pos=n;shift(n);lever()}
TH.onpointerdown=e=>{if(!G||drag)return;e.preventDefault();e.stopPropagation();drag={id:e.pointerId};TH.setPointerCapture(e.pointerId);TH.classList.add('drag');G.ap=0;move(e)};
TH.onpointermove=move;
TH.onpointerup=TH.onpointercancel=TH.onlostpointercapture=e=>{if(!drag||e.pointerId!=drag.id)return;drag=null;TH.classList.remove('drag');lever()};
TH.oncontextmenu=TH.ondragstart=()=>false;
(function loop(){lever();requestAnimationFrame(loop)})();
function ui(){$('ap').className=G.ap?'on':'';$('ff').className=G.ff>1?'on':'';$('lt').className=G.lt?'on':''}
let grab=null;const W=$('wh'),ang=e=>{const r=W.getBoundingClientRect();return Math.atan2(e.clientY-r.top-r.height/2,e.clientX-r.left-r.width/2)};
W.ondragstart=()=>false;W.onpointerdown=e=>{e.preventDefault();W.setPointerCapture(e.pointerId);grab=ang(e);G.ap=0;ui()};
W.onpointermove=e=>{if(grab==null)return;let a=ang(e),d=Math.atan2(Math.sin(a-grab),Math.cos(a-grab));grab=a;G.r=cl(G.r+d*.42*(S.steerSensitivity||1),-1,1)};W.onpointerup=W.onpointercancel=()=>grab=null;
$('horn').onclick=()=>{horn();G.o.forEach(o=>{if(o.t&&o.z-G.s<1.5)o.x+=o.x>G.x?.35:-.35})};
$('ap').onclick=()=>{G.ap^=1;ui()};$('ff').onclick=()=>{G.ff=G.ff>1?1:4;ui()};$('cam').onclick=()=>{G.cam=(G.cam+1)%5;G.ch=G.h;ui()};$('lt').onclick=()=>{G.lt^=1;ui()};
$('pa').onclick=()=>{G.pause=1;ask('বিরতি। OK = চালিয়ে যান, Cancel = ঘাটে ফিরুন').then(y=>{if(y)G.pause=0;else end(0)})};
function startTrip(){if(P.fuel<30||P.hp<20)return say('আগে মেরামত ও তেল ভরুন');
const len=8+rlen(dest)/25,o=[];for(let z=1;z<len-.5;z+=.45+R()*.4)o.push({z,x:R()*1.6-.8,t:R()<.65?1:0,v:R()<.5?.004:-.004});
G={s:0,x:W3[origin][0],z:W3[origin][1],h:0,r:0,v:0,g:3,len,o,ap:0,ff:1,cam:0,lt:night,lyaw:0,pause:0,left:0,t:0,hit:0,wp:1};show('game');ui()}
$('go').onclick=startTrip;
function end(ok){let m='যাত্রা বাতিল';if(ok){const pay=fare(dest)*(.5+P.hp/200);P.cash+=pay;P.earn+=pay;P.trips++;P.best=[...(P.best||[]),[`${placeName(origin)} → ${D[dest][0]}`,pay]].sort((a,b)=>b[1]-a[1]).slice(0,10);m='ঘাটে ভিড়েছে! আয় '+tk(pay)}G=null;say(m);show('port');menu()}
const T=THREE,LL=p=>[(p[1]-90.41)*1450,(23.71-p[0])*1450];
const W3=[[23.71,90.41],[23.23,90.65],[22.70,90.37],[22.36,90.33],[22.69,90.65],[22.28,91.10],[21.82,90.12],[22.58,89.97],[22.16,90.12],[22.42,90.55],[22.20,90.95],[22.49,91.45],[21.45,91.97]].map(LL),
N=W3.concat([[23.55,90.60],[22.92,90.72],[21.85,91.65]].map(LL)),M13=[0,13,1],MB=[0,13,1,14,2],BH=[0,13,1,14,4],
ROUTE=[M13,MB,[...MB,3],BH,[...BH,10,5],[...MB,3,6],[...MB,7],[...MB,3,8],[...BH,9],[...BH,10],[...BH,10,5,11],[...BH,10,5,11,15,12]];
function routeFor(from,to){if(from===to)return[from];const adj=Array.from({length:N.length},()=>[]);for(const r of ROUTE)for(let i=1;i<r.length;i++){const a=r[i-1],b=r[i];if(!adj[a].includes(b))adj[a].push(b);if(!adj[b].includes(a))adj[b].push(a)}const q=[[from]],seen=new Set([from]);while(q.length){const p=q.shift(),n=p[p.length-1];for(const v of adj[n]){if(seen.has(v))continue;const np=p.concat(v);if(v===to)return np;seen.add(v);q.push(np)}}return[]}
const placeName=n=>n===0?'ঢাকা':(D[n-1]?.[0]||'নির্বাচিত ঘাট');

const ren=new T.WebGLRenderer({canvas:$('c'),antialias:!matchMedia('(pointer:coarse)').matches,powerPreference:'high-performance',stencil:false,depth:true});ren.setPixelRatio(Math.min(devicePixelRatio,1.5));
let sc,cam,me,water,ripple,people=[],wake=[],traffic=[],isles=[],rain,big=0;
const mats={},M=c=>mats[c]||(mats[c]=new T.MeshPhongMaterial({color:c}));
const add=(p,g,m,x,y,z)=>{const o=new T.Mesh(g,m.isMaterial?m:M(m));o.position.set(x,y,z);p.add(o);return o};
const box=(p,w,h,d,c,x,y,z)=>add(p,new T.BoxGeometry(w,h,d),c,x,y,z);
const cyl=(p,r,h,c,x,y,z)=>add(p,new T.CylinderGeometry(r,r,h,10),c,x,y,z);
function tex(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));return new T.CanvasTexture(c)}
let WIN=[];
const winTex=(wall,rep,lit)=>{const mk=l=>{const t=tex(64,64,x=>{x.fillStyle=wall;x.fillRect(0,0,64,64);x.fillStyle=l?'#ffd87a':'#1d3c52';x.fillRect(10,14,19,34);x.fillRect(36,14,19,34);x.fillStyle='#0004';x.fillRect(0,58,64,6)});t.wrapS=T.RepeatWrapping;t.repeat.x=rep;return t};
 const d=mk(0),n=mk(1),m=new T.MeshPhongMaterial({map:d});m.userData={d,n};WIN.push(m);return m};
function sign(p,text,w,x,y,z,ry,bg,fg){const m=new T.MeshBasicMaterial({map:tex(512,96,q=>{q.fillStyle=bg;q.fillRect(0,0,512,96);q.fillStyle=fg||'#fff';q.font='700 56px sans-serif';q.textAlign='center';q.fillText(text,256,68,500)}),});add(p,new T.PlaneGeometry(w,w*.19),m,x,y,z).rotation.y=ry}
const BALL=new T.SphereGeometry(1,14,10),CAP=new T.SphereGeometry(1,14,8,0,7,0,1.5),LEG=new T.CylinderGeometry(.11,.11,.6,8);
function ball(p,c,x,y,z,sx,sy,sz){const o=add(p,BALL,c,x,y,z);o.scale.set(sx,sy,sz);return o}
function person(p,x,y,z){const g=new T.Group(),c=[0xc93c4a,0x3567c9,0xf4b62c,0x1fa79a,0xf4f4f0,0x7b3fa0][R()*6|0];
 for(const q of[-.16,.16]){add(g,LEG,0x2b2f45,q,.3,0);ball(g,c,q*2.7,.98,0,.11,.4,.11)}
 ball(g,c,0,1,0,.38,.55,.3);ball(g,0xb07a55,0,1.76,0,.27,.29,.27);add(g,CAP,0x1b1210,0,1.8,-.03).scale.set(.29,.3,.29);
 g.position.set(x,y,z);p.add(g);return g}
const arch=(col,rep)=>{const mk=lit=>{const t=tex(64,96,x=>{x.fillStyle='#eef0ec';x.fillRect(0,0,64,96);x.fillStyle=lit?['#ffd27a','#ffd27a','#c99bff','#9fd4ff'][R()*4|0]:'#26333d';x.beginPath();x.moveTo(14,84);x.lineTo(14,36);x.arc(32,36,18,3.1416,0);x.lineTo(50,84);x.fill();x.fillStyle='#eef0ec';x.fillRect(12,62,40,4);for(let i=20;i<48;i+=9)x.fillRect(i,62,2,22);x.fillStyle=col;x.fillRect(0,90,64,6)});t.wrapS=T.RepeatWrapping;t.repeat.x=rep;return t};
 const d=mk(0),n=mk(1),m=new T.MeshPhongMaterial({map:d});m.userData={d,n};WIN.push(m);return m};
function crowd(p,x0,x1,y,z0,z1,n){n=n*DEN[Q]|0;const col=[0xc93c4a,0x3567c9,0xf4b62c,0x1fa79a,0xf4f4f0,0x7b3fa0,0x222831,0xe8641e],C1=new T.Color(),
 b=new T.InstancedMesh(new T.CylinderGeometry(.2,.34,1.3,6),new T.MeshPhongMaterial(),n),h=new T.InstancedMesh(new T.SphereGeometry(.26,6,5),M(0x8a5a3c),n);
 for(let i=0;i<n;i++){const x=x0+R()*(x1-x0),z=z0+R()*(z1-z0),k=.8+R()*.3;O.rotation.set(0,0,0);O.scale.set(k,k,k);O.position.set(x,y+.65*k,z);O.updateMatrix();b.setMatrixAt(i,O.matrix);b.setColorAt(i,C1.set(col[i%8]));O.position.y=y+1.55*k;O.updateMatrix();h.setMatrixAt(i,O.matrix)}
 b.frustumCulled=h.frustumCulled=false;p.add(b,h)}
function launch(col,i,name){const g=new T.Group(),len=30+i*.6,wd=8+i*.12,a=len/2,b=wd/2,d=L[i].d+1;
 const s=new T.Shape();s.moveTo(-b*.75,-a);s.quadraticCurveTo(-b,-a,-b,-a+3);s.lineTo(-b,a*.4);s.quadraticCurveTo(-b*.95,a*.85,0,a+5);s.quadraticCurveTo(b*.95,a*.85,b,a*.4);s.lineTo(b,-a+3);s.quadraticCurveTo(b,-a,b*.75,-a);
 const e=new T.ExtrudeGeometry(s,{depth:1,bevelEnabled:false,curveSegments:20});e.rotateX(Math.PI/2);
 const slab=(c,y,t,w,l)=>add(g,e,c,0,y,0).scale.set(w,t,l);
 slab(col,2.6,2,1,1);slab(0x8f2226,.7,.8,.98,.99);slab(0xf4f4f0,2.9,.3,1.03,1.01);
 for(let k=0;k<d;k++){const y=2.9+k*2.4,l=len*(.8-k*.04),z=-2,side=arch(col,l/2|0),W=M(0xeef0ec),front=z+l/2;
  add(g,new T.BoxGeometry(wd*.86,2.15,l),[side,side,W,W,W,side],0,y+1.07,z);
  box(g,wd,.25,l,0xf4f4f0,0,y+2.27,z);add(g,new T.CylinderGeometry(b,b,.25,28),0xf4f4f0,0,y+2.27,front);
  add(g,new T.TorusGeometry(b-.1,.07,6,28,Math.PI),0xffffff,0,y+1,front).rotation.x=1.5708;
  for(let q=0;q<=12;q++){const t=q/12*Math.PI;cyl(g,.07,1,0xffffff,Math.cos(t)*(b-.1),y+.5,front+Math.sin(t)*(b-.1))}
  for(const x of[-b+.1,b-.1]){cyl(g,.15,2.2,0xf4f4f0,x,y+1.1,front);box(g,.1,.1,l,0xffffff,x,y+1,z);for(let q=-l/2;q<=l/2;q+=2)box(g,.08,1,.08,0xffffff,x,y+.5,z+q)}
  for(let n=0;n<5;n++)person(g,(R()-.5)*wd*.7,y,front+R()*2).scale.setScalar(.75)}
 const top=2.9+d*2.4,roof=len*(.8-(d-1)*.04);
 box(g,wd*.6,2,6,0xf4f4f0,0,top+1,roof/2-7);box(g,wd*.62,.8,6.1,0x26333d,0,top+1.3,roof/2-7);box(g,wd*.75,.25,7.5,0xf4f4f0,0,top+2.1,roof/2-7);
 crowd(g,-wd*.42,wd*.42,top,-roof/2,roof/2-11,80);
 for(const x of[-b*.6,b*.6]){ball(g,0xe8641e,x,top+.6,-len*.2,.7,.55,2.2);cyl(g,.12,5,0x222222,x*.5,top+4,roof/2-8);box(g,2,.12,.12,0x222222,x*.5,top+6,roof/2-8)}
 cyl(g,1,3,0x222a33,0,top+1.5,-len*.28);cyl(g,1.05,.6,0xc93c4a,0,top+2.4,-len*.28);cyl(g,.1,6,0xdddddd,0,top+3,roof/2);box(g,2.4,1.4,.08,0x0a7a47,1.3,top+5.2,roof/2);ball(g,0xfff3b0,0,3.6,a+3,.5,.5,.5);
 sign(g,name,wd*.95,0,top-.1,roof/2-2+b+.15,0,'#f4f4f0','#c01f2a');sign(g,'ঢাকা - '+D[dest][0]+' - ঢাকা',wd*.9,0,3.5,len*.4-2+b+.15,0,'#f4f4f0','#14315c');
 sign(g,'লঞ্চ কিং',wd*.9,0,1.6,-a-.15,Math.PI,'#f4f4f0','#a3262c');
 for(const x of[-1,1])sign(g,'লঞ্চ কিং',len*.45,x*(b+.15),1.6,-len*.05,x*1.57,'#f4f4f0','#a3262c');
 sc.add(g);return g}
let MATS;
function moored(g,px,pz,k,name){const col=[0xb5463a,0x2f8f6a,0x2d7fa8,0xb5463a,0x8a9296][k%5],len=30+k%3*4;box(g,len,2,9,[0x14315c,0x8f2226,0x1f6e6a][k%3],px,1.4,pz);
 for(let f=0;f<3;f++){box(g,len-3-f,1.9,8,MATS[0],px,3.4+f*2.3,pz);box(g,len-2-f,.25,9,0xf4f4f0,px,4.45+f*2.3,pz)}box(g,len-6,.3,7.5,col,px,9.4,pz);box(g,5,1.6,5,0xf4f4f0,px-len/3,10.2,pz);
 sign(g,name,12,px+len/2+.2,4.4,pz,1.57,'#f4f4f0','#14315c');crowd(g,px-len/2,px+len/2,9.55,pz-3.4,pz+3.4,45);isles.push([g.position.x+px-8,g.position.z+pz,6],[g.position.x+px+9,g.position.z+pz,6])}
function terminal(g,i){MATS=[winTex('#eef0ec',14)];const roof=[0x2f8f5a,0x2563a8,0x8d9296,0x2f8f5a][i%4],big=i==0;
 for(let a=big?-190:-20;a<=(big?20:20);a+=20){box(g,8,.25,16,roof,1,6.6,a);cyl(g,.5,6,0xf4b62c,4,3,a-7);box(g,16,.5,2.5,0x2563a8,-9,2.6,a);box(g,16,.2,3,roof,-9,5.4,a)}
 if(big){box(g,8,2.2,170,0x2a5f7a,1,.9,-108);box(g,54,3,140,0x8f8a7c,-25,0,-130);
  for(let k=0;k<16;k++)moored(g,24+k%3*3+(k>8?44:0),-55-(k%9)*14,k,['অগ্রদূত','নদীর রাজা','মেঘনা কুইন','সোনার তরী','রূপসী বাংলা'][k%5]);
  crowd(g,-2,4.5,2.2,-190,-20,420);crowd(g,-18,0,3.35,-171,-169,40);
  box(g,420,2,12,0x8d9296,110,18,-330);for(let x=-80;x<=300;x+=48)box(g,5,18,8,0xa9aeb0,x,8,-330);for(let x=-100;x<=320;x+=7)box(g,.4,2,.4,0xdddddd,x,20,-324);
  const ms=['#d8c3a0','#b5654d','#5aa58f','#e6e0d0','#c0453c'].map(c=>winTex(c,4));
  for(let k=0;k<44;k++){const h=8+R()*24,row=k%2;box(g,10,h,10,ms[k%5],-42-row*13-R()*4,1.5+h/2,-200+(k>>1)*12)}}
 for(let k=0;k<(big?28:6);k++){const bx=48+R()*90,bz=(big?-210:-90)+R()*(big?150:50),b=new T.Group();b.position.set(bx,.5,bz);b.rotation.y=R()*6;g.add(b);box(b,1.8,.7,6,0x3a2a1e,0,0,0);for(const e of[-3.6,3.6])add(b,new T.ConeGeometry(.9,2,4),0x3a2a1e,0,.2,e).rotation.x=e>0?1.57:-1.57;person(b,0,.2,1.5);isles.push([g.position.x+bx,g.position.z+bz,2])}}
function dress(g,i){const flag=[0xe8343f,0xffd21f,0x1f8a4e,0x2d6cdf,0xffffff];
 for(let a=-22;a<=22;a+=2)add(g,new T.ConeGeometry(.5,1,3),flag[(a+22)/2%5],4,6.1-Math.cos(a*.5)*.25,a).rotation.x=3.1416;
 if(i==0){for(let z=-170;z<=-20;z+=50){box(g,20,.6,4,0x8a9296,-9,3,z);box(g,20,.3,4.6,0x2a4f9a,-9,7,z);for(let x=-18;x<=0;x+=4.5){for(const q of[-2,2])cyl(g,.15,4,0xdddddd,x,5,z+q);add(g,new T.ConeGeometry(1.5,2,3),x%9?0x1d6fd6:0xbfe03a,x,4.2,z+2.2).rotation.x=3.1416}}
   for(let z=-185;z<=15;z+=13){cyl(g,.7,6,0xf4b62c,5.5,3,z);cyl(g,.72,1.4,0x222222,5.5,5.4,z)}
   box(g,6,16,46,0xd9c9a3,-34,9,-22);for(let y=4;y<16;y+=4)box(g,.3,2,42,0x2b4050,-30.9,y,-22);sign(g,'সদরঘাট লঞ্চ টার্মিনাল, ঢাকা',40,-30.6,19.5,-22,1.57,'#b5121f')}
 else if(i==7||i==13){box(g,34,1,130,0xd9c28e,-10,1.2,0);for(let k=0;k<14;k++){const z=-60+k*9;add(g,new T.ConeGeometry(2.4,1.2,8),flag[k%5],-3,5,z);cyl(g,.1,3,0xdddddd,-3,3.4,z)}}
 else if(i==5||i==11||i==12){for(let z=-55;z<=55;z+=4){cyl(g,.35,4,0x5a3a22,6,1,z);box(g,4,.25,3.6,0x8b6b45,4,2.9,z)}}
 else if(i==1||i==2){box(g,16,8,40,0xe6e0d0,-26,5.5,30);add(g,new T.CylinderGeometry(11,11,42,3),i==1?0xa8452f:0x2a4f9a,-26,11,30).rotation.x=-1.5708;
   for(let k=0;k<16;k++){box(g,3,2,2.6,flag[k%5],-9,2.6,-56+k*4);person(g,-6,1.7,-56+k*4)}}}
function ghat(n,x,z,i){const g=new T.Group();g.position.set(x,0,z);sc.add(g);
 box(g,52,3,124,0x6d8a45,-24,0,0);box(g,14,3.4,90,0xb8ab90,-5,0,0);
 box(g,8,2.2,46,0x8b2f28,1,.9,0);box(g,8.2,.3,46,0x8d9296,1,2.1,0);
 for(let a=-20;a<=20;a+=8){add(g,new T.TorusGeometry(.9,.35,6,10),0x141414,5.3,1,a).rotation.y=1.57;cyl(g,.18,4,0xdddddd,-2,4.2,a);cyl(g,.35,.8,0xf4b62c,4,2.6,a+3)}
 terminal(g,i);dress(g,i);
 sign(g,n+' লঞ্চ ঘাট',24,3.6,8.2,0,1.57,'#0b2947');
 for(let k=0;k<11;k++){const h=5+R()*(i?9:22),a=-52+k*10.4,c=['#d8c3a0','#b5654d','#9bb3b8','#e6e0d0','#c9a24a'][k%5],m=winTex(c,3,night);m.map.wrapT=T.RepeatWrapping;m.map.repeat.y=h/3|0;add(g,new T.BoxGeometry(8,h,8),[m,m,M(0x777770),M(c),m,m],-24-R()*14,1.5+h/2,a)}
 for(let k=0;k<34;k++)plant(x-10-R()*8,1.5,z-60+R()*120,i==6);for(let k=0;k<5;k++)hut(x-42-R()*6,1.5,z-50+k*24);
 for(let k=0;k<30;k++)person(g,-8+R()*11,2.2,-22+R()*44);
 for(const a of[-30,30]){const p=launch(cols[1+R()*5|0],2+R()*5|0,L[R()*19|0].n);p.position.set(x+44,0,z+a);p.scale.setScalar(.7);isles.push([x+44,z+a,8])}
 for(let k=0;k<4;k++){const b=box(g,2,.9,7,0x5a3a22,9+R()*4,.4,(k<2?-1:1)*(58+k*5));person(b,0,.3,0)}}
const WAVE=`uniform float t,amp,spd;uniform vec4 boat;
float wave(vec2 p){return amp*(.5*sin(dot(p,vec2(.11,.05))+t*1.4)+.35*sin(dot(p,vec2(-.04,.15))+t*1.9)+.18*sin(dot(p,vec2(.27,.21))+t*2.7));}
vec2 wk(vec2 p){vec2 r=p-boat.xy;float b=17.-dot(r,boat.zw),q=dot(r,vec2(boat.w,-boat.z));if(b<0.)return vec2(0.);
 float a=abs(q)-(4.+b*.36),w=exp(-a*a/9.)*exp(-b/80.)*spd,s=max(b-30.,0.),c=b>30.?exp(-q*q/(18.+s*1.5))*exp(-s/65.)*spd:0.;
 return vec2(w*1.3*sin(b*.55-t*7.)+c*.35*sin(b*.9-t*9.),c+w*.7);}`;
const water_mat=()=>new T.ShaderMaterial({uniforms:{t:{value:0},amp:{value:.7},spd:{value:0},boat:{value:new T.Vector4()},night:{value:0},sl:{value:0},rn:{value:0},sky:{value:new T.Color()},trail:{value:Array.from({length:20},()=>new T.Vector2())},refl:{value:null},rk:{value:0},res:{value:new T.Vector2(1,1)},sun:{value:new T.Color()},fn:{value:200},ff:{value:750}},
vertexShader:WAVE+`varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);p.y+=wave(p.xz)+wk(p.xz).x;w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,
fragmentShader:WAVE+`uniform float night,sl,rn,fn,ff;uniform vec3 sky,sun;uniform vec2 trail[20],res;uniform sampler2D refl;uniform float rk;varying vec3 w;
float hs(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+1.),f.x),f.y);}
float H(vec2 p,float d){float k=exp(-d/220.);return wave(p)+wk(p).x+k*(.38*ns(p*.35+vec2(t*.6,t*.35))+.16*ns(p*.9-vec2(t*.9,-t*.5)));}
void main(){vec2 p=w.xz;float d=distance(cameraPosition,w),h=H(p,d);vec3 n=normalize(vec3(h-H(p+vec2(.5,0),d),.5,h-H(p+vec2(0,.5),d))),v=normalize(cameraPosition-w);
 float fr=.04+.96*pow(1.-max(dot(n,v),0.),4.);vec3 deep=mix(vec3(.30,.24,.15),vec3(.012,.025,.04),night),c=mix(deep*(.85+.5*max(n.x*-.6+n.z*.4,0.)),sky,clamp(fr,0.,.75));
 if(rk>0.){vec2 uv=gl_FragCoord.xy/res;uv.y=1.-uv.y;vec3 rc=texture2D(refl,uv+n.xz*.06).rgb;c=mix(c,rc,clamp(.16+fr+night*.25,0.,.8)*rk);}
 vec3 l=normalize(vec3(-.5,.45,.3));c+=sun*.65*pow(max(dot(reflect(-l,n),v),0.),140.)*(1.-rn*.8);
 float fo=clamp(wk(p).y,0.,1.)*smoothstep(.3,.75,ns(p*.8+t)*.6+ns(p*2.3-t)*.4)+smoothstep(.75,1.,wave(p)/amp)*ns(p*1.5+t*2.)*.35;
 c=mix(c,mix(vec3(.9,.94,.93),vec3(.3,.37,.45),night),clamp(fo,0.,.9));
 vec2 g=floor(p/3.),q=fract(p/3.)-.5;float a=fract(t*1.5+hs(g)),rr=length(q-(vec2(hs(g+3.),hs(g+7.))-.5)*.4);c+=rn*(1.-a)*.25*(1.-smoothstep(0.,.05,abs(rr-a*.35)))*exp(-d/160.);
 c+=night*mix(vec3(1.,.72,.3),vec3(.9,.2,.85),step(.55,ns(p*.13)))*.65*exp(-dot(p-boat.xy,p-boat.xy)/900.)*smoothstep(.45,.85,ns(p*vec2(.5,1.4)+t*2.));
 c+=night*(1.-rn)*vec3(.5,.62,.9)*.55*pow(max(dot(reflect(-normalize(vec3(-.5,.31,.82)),n),v),0.),45.);
 vec2 sp=p-boat.xy-boat.zw*48.;c+=sl*vec3(1.,.9,.65)*.3*exp(-dot(sp,sp)/420.)*(.7+.6*ns(p*.8+t));
 vec2 bp=p-boat.xy,lc=vec2(dot(bp,vec2(boat.w,-boat.z))-3.,dot(bp,boat.zw));c*=1.-.35*(1.-smoothstep(.6,1.3,length(lc/vec2(8.,24.))))*(1.-rn);
 c=mix(c,vec3(.12,.16,.07),smoothstep(.62,.8,ns(p*vec2(.05,.16)+n.xz*1.5))*.35*(1.-night));
 float tf=0.;for(int i=0;i<19;i++){vec2 a=trail[i],e=trail[i+1]-a,pa=p-a;float h2=clamp(dot(pa,e)/max(dot(e,e),.01),0.,1.),dd2=length(pa-e*h2),age=(float(i)+h2)/19.,side=dd2-(5.+age*15.);
  tf=max(tf,max(exp(-side*side/(2.5+age*9.)),exp(-dd2*dd2/22.)*(1.-age))*(1.-age));}
 c=mix(c,mix(vec3(.88,.92,.92),vec3(.32,.38,.46),night),clamp(tf*spd*smoothstep(.25,.7,ns(p*.9+t*.7)*.6+ns(p*2.7-t)*.4)*1.5,0.,.92));
 gl_FragColor=vec4(mix(c,sky,smoothstep(fn,ff,d)),1.);}`});
let hemi,sunL,lamp,rainL,stars;
const waveH=(x,z,t,a)=>a*(.5*Math.sin(x*.11+z*.05+t*1.4)+.35*Math.sin(-x*.04+z*.15+t*1.9)+.18*Math.sin(x*.27+z*.21+t*2.7));
function setSky(){G.vt2=G.vn>=2;const t=G.vn,w=G.vw,n=t==1,dull=w==1||w==3||w==4||w==5;
 const sky=n?(dull?'#141b28':'#0a1430'):w==4?'#59646e':dull||w==2?'#95a2aa':t==3?'#f3c3b4':t==2?'#f2a164':'#a9d4ee',top=n?'#02040f':w==4?'#262d38':dull||w==2?'#66747e':t==3?'#6d8fd0':t==2?'#4b4a86':'#3f8fd8';
 if(sc.background&&sc.background.dispose)sc.background.dispose();sc.background=tex(4,256,x=>{const q=x.createLinearGradient(0,0,0,256);q.addColorStop(0,top);q.addColorStop(.55,sky);x.fillStyle=q;x.fillRect(0,0,4,256)});
 const near=w==2?40:220,far=w==2?220:w==4?450:760;sc.fog=new T.Fog(new T.Color(sky),near,far);
 hemi.intensity=n?.3:dull?.55:t>=2?.6:.75;sunL.intensity=n?.18:dull?.3:.9;sunL.color.set(n?0x8fa8ff:t>=2?0xff9a55:0xffdfa8);
 const u=water.material.uniforms;u.night.value=n?1:0;u.rn.value=w==1||w==4||w==5?1:0;u.amp.value=w==4?1.6:w==5?1.25:w==1?1:.7;u.sky.value.set(sky);u.sun.value.set(n?0x8aa8e0:dull?0x777777:t>=2?0xffa045:0xffd98a);u.fn.value=near;u.ff.value=far;
 for(const m of WIN){const x=m.userData[n?'n':'d'];x.wrapS=x.wrapT=T.RepeatWrapping;x.repeat.copy(m.userData.d.repeat);m.map=x;m.emissive.set(n?0x666644:0);m.needsUpdate=true}
 for(const c of clouds){c.m.material.color.set(n?0x2a3348:w==4?0x454d57:dull?0x9aa4aa:t>=2?0xffc0a0:0xffffff);c.m.material.opacity=dull?.95:n?.5:.75}
 rainL.visible=w==1||w==4||w==5;rainL.material.opacity=w==5?.9:.4;stars.visible=n&&!dull&&w!=2;moon.visible=stars.visible;
 $('wn').textContent=['দিন','রাত','সূর্যাস্ত','সূর্যোদয়'][t];$('wr').textContent=['পরিষ্কার','বৃষ্টি','কুয়াশা','মেঘলা','ঝড়','ভারী বৃষ্টি'][w];$('wq').textContent=['লো','মিডিয়াম','হাই','আল্ট্রা'][Q]}
const bar=document.createElement('div');bar.style.cssText='position:absolute;left:calc(min(38vh,38vw) + 16px);bottom:64px;display:flex;gap:6px';bar.innerHTML='<button id="wn"></button><button id="wr"></button><button id="wq"></button>';$('game').append(bar);
$('wn').onclick=()=>{G.vn=[2,3,1,0][G.vn];setSky()};$('wr').onclick=()=>{G.vw=[3,5,0,1,2,4][G.vw];setSky()};
$('wq').onclick=()=>{Q=(Q+1)%4;try{localStorage.lkq=Q}catch(e){}const w=G.vw,n=G.vn;build();G.vw=w;G.vn=n;setSky()};
const pts=new Map();let pin=0,orb=0,orbV=0;$('c').addEventListener('dblclick',()=>{orb=0;orbV=0;zm=1});$('c').addEventListener('pointerdown',e=>pts.set(e.pointerId,e));
$('c').addEventListener('pointermove',e=>{const o=pts.get(e.pointerId);if(!o)return;pts.set(e.pointerId,e);if(pts.size==1){orb+=(e.clientX-o.clientX)*.007*(S.cameraSensitivity||1);orbV=cl(orbV+(e.clientY-o.clientY)*.004*(S.cameraSensitivity||1),-.65,.65)}if(pts.size==2){const[a,b]=[...pts.values()],d=Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY);if(pin)zm=cl(zm*pin/d,.5,2.2);pin=d}});
for(const t of['pointerup','pointercancel'])addEventListener(t,e=>{pts.delete(e.pointerId);pin=0});
$('c').addEventListener('wheel',e=>zm=cl(zm+e.deltaY*.001,.5,2.2),{passive:true});$('c').style.touchAction='none';
let Q=1,zm=1,clouds=[],puffs=[],moon,bolt=0,bank={},huts;try{Q=+(localStorage.lkq??1)}catch(e){} const MOBILE=matchMedia('(pointer:coarse)').matches;if(MOBILE)Q=Math.min(Q,1);
const DEN=[.18,.28,.48,.72],SEG=[40,56,80,112],PR=[.72,.82,1,1.15],V=new T.Vector3(),O=new T.Object3D();
const GEO={t:new T.CylinderGeometry(.7,1,1,6),b:new T.IcosahedronGeometry(1,1),f:new T.ConeGeometry(1,1,4),s:new T.IcosahedronGeometry(1,0),c:new T.CircleGeometry(1,8).rotateX(-Math.PI/2),l:new T.PlaneGeometry(1,1,2,6)};
{const q=GEO.l.attributes.position;for(let i=0;i<q.count;i++){const v=q.getY(i)+.5,x=q.getX(i)*Math.sin(Math.min(1,v*.9+.08)*3.14);q.setXYZ(i,x,.22*v-.55*v*v-Math.abs(x)*.25,v)}GEO.l.computeVertexNormals()}
let chunks={},C;const FM={},leaf=c=>FM[c]||(FM[c]=new T.MeshPhongMaterial({color:c,side:T.DoubleSide}));
function part(g,c,x,y,z,sx,sy,sz,ry=0,rz=0,lv='core'){O.position.set(x,y,z);O.rotation.set(g=='l'?rz:0,ry,g=='l'?0:rz,'YXZ');O.scale.set(sx,sy,sz);O.updateMatrix();const B=C[lv];(B[g+c]||(B[g+c]={g,c,m:[]})).m.push(O.matrix.clone())}
function plant(x,y,z,sundar){const k=sundar?[9,10,11,11][R()*4|0]:(R()*9|0),h=.8+R()*.5,key=(x/350|0)+','+(z/350|0);C=chunks[key]||(chunks[key]={x:((x/350|0))*350,z:((z/350|0))*350,core:{},hi:{},lo:{}});
 const trunk=(H,r,c=0x5d422a,dx=0,dz=0,lean=0,lv)=>part('t',c,x+dx,y+H/2,z+dz,r,H,r,R()*6,lean,lv);
 const fronds=(H,n,l,w,c,lift)=>{for(let i=0;i<n;i++)part('l',c,x,y+H,z,w,l,l,i*6.283/n+R()*.4,lift-R()*.5,i%2?'hi':'core')};
 const crown=(H,rx,ry,c,n,sp)=>{for(let i=0;i<n;i++)part('b',c,x+(R()-.5)*sp,y+H+(R()-.5)*ry,z+(R()-.5)*sp,rx,ry,rx,R()*3,0,i<3?'core':'hi')};
 let H=6*h,top=0x2f6b2a;
 if(k==0){H=10*h;for(let i=0;i<5;i++)trunk(2.2*h,.34-i*.03,i%2?0x8a7355:0x766248,i*i*.07,0,-i*.05);x+=1.3;top=0x4f9a35;fronds(H,11,6*h,1.5*h,top,-.5)}
 else if(k==1){H=12*h;trunk(H,.17,0x9a9a80);part('t',0x6f9a3a,x,y+H,z,.3,1.6,.3);top=0x3f8a30;fronds(H+.8,7,2.8*h,.9,top,-.6)}
 else if(k==2){H=11*h;trunk(H,.5,0x2f251c);top=0x4a7a38;for(let i=0;i<18;i++){const q=i*2.4,t=(i%5)*.35-.6;part('f',i%2?top:0x5c8a40,x+Math.sin(q)*Math.cos(t)*1.5,y+H+Math.sin(t)*1.8,z+Math.cos(q)*Math.cos(t)*1.5,.9,2.4,.12,q,1.57-t,i<9?'core':'hi')}}
 else if(k==3){H=6*h;for(let i=0;i<6;i++)part('t',i%2?0x6b4f33:0x4d3a26,x,y+.5+i,z,.42,1,.42);top=0x7f9a55;fronds(H,14,3.4*h,.6,top,-.9);part('b',0xd98a1e,x,y+H-.7,z,.6,.5,.6)}
 else if(k==4){H=6*h;top=0x2a5a26;for(let i=0;i<7;i++)trunk(i?4.5*h:5*h,i?.12:.9,0x5a4a38,i?Math.sin(i)*3.2*h:0,i?Math.cos(i)*3.2*h:0);crown(H,3.4*h,1.9*h,top,8,6*h)}
 else if(k==5){H=7*h;top=0x6fa63c;trunk(4*h,.75,0x8a8378);for(const a of[-.8,0,.8])trunk(4.5*h,.25,0x8a8378,a*1.8,a,-a*.7);crown(H,2.6*h,1*h,top,7,8*h);part('b',0xb06a4a,x+2,y+H+1,z,1,.5,1,0,0,'hi')}
 else if(k==6){H=5.5*h;top=0x2c5e25;trunk(3*h,.55);crown(H,2.4*h,2.5*h,top,5,2.4*h);for(let i=0;i<6;i++)part('s',0xd9a62b,x+(R()-.5)*3.6,y+H-1.4*h-R(),z+(R()-.5)*3.6,.22,.34,.22,0,0,'hi')}
 else if(k==7){H=5*h;top=0x1f4f22;trunk(H,.4,0x6a5844);crown(H,1.5*h,2.1*h,top,5,1.6*h);for(let i=0;i<5;i++)part('s',0x8f9a2c,x+(i%2?.5:-.5),y+1+i*.6,z+(R()-.5),.4,.65,.4,0,0,i<3?'core':'hi')}
 else if(k==8){H=8*h;top=0x86ad3c;for(let i=0;i<9;i++){const a=(R()-.5)*2.5,b=(R()-.5)*2.5;trunk(H,.11,0xa9b24c,a,b,a*.14);part('l',top,x+a*2,y+H,z+b*2,.8,2.6,2.6,R()*6,-.2,i%2?'hi':'core')}}
 else if(k==9){H=9*h;top=0x3d6b35;trunk(H,.28,0x6b4c3a);crown(H,1.3*h,1.5*h,top,5,2*h);for(let i=0;i<10;i++)part('f',0x57483a,x+(R()-.5)*4,y+.45,z+(R()-.5)*4,.12,.9,.12,0,0,'hi')}
 else if(k==10){H=4*h;top=0x69a04a;for(const a of[-1,0,1])trunk(H,.16,0x9a8f7c,a*.4,a*.2,-a*.22);for(let i=0;i<12;i++)part('s',i<9?top:0xb5673a,x+(R()-.5)*3.6,y+H+(R()-.3)*2,z+(R()-.5)*3.6,.65,.4,.65,R()*3,0,i<6?'core':'hi')}
 else{H=1;top=0x5a9430;fronds(.8,9,5*h,1.2,top,-1.15);part('s',0x6a4a22,x,y+.8,z,.6,.5,.6)}
 part('c',0,x,y+.06,z,2.6*h,1,2.6*h);part('s',top,x,y+H,z,2*h,1.5*h,2*h,0,0,'lo')}
function flora(){for(const k in chunks){const c=chunks[k];for(const lv of['core','hi','lo']){const g=new T.Group();c['g'+lv]=g;sc.add(g);for(const n in c[lv]){const b=c[lv][n],m=new T.InstancedMesh(GEO[b.g],b.g=='c'?new T.MeshBasicMaterial({color:0x06140a,transparent:true,opacity:.3,depthWrite:false}):b.g=='l'?leaf(b.c):M(b.c),b.m.length);b.m.forEach((q,i)=>m.setMatrixAt(i,q));m.frustumCulled=false;m.castShadow=lv!='lo'&&b.g!='c';m.receiveShadow=true;g.add(m)}}}}
function lod(){const n=[150,240,360,520][Q];for(const k in chunks){const c=chunks[k],d=Math.hypot(G.x-c.x-175,G.z-c.z-175);c.ghi.visible=d<n;c.gcore.visible=d<n*2.2;c.glo.visible=d>=n*2.2&&d<1000}}
let TIN;
function hut(x,y,z){const w=5+R()*3;for(const a of[-1,1])for(const b of[-1,1])cyl(sc,.2,1.4,0x4a3322,x+a*2,y+.5,z+b*w*.4);
 box(sc,5,2.6,w,[0x9a7a55,0xa7b9a0,0x7d97a8,0xc9b48a][R()*4|0],x,y+2.4,z);add(sc,new T.CylinderGeometry(3.4,3.4,w+1,3),TIN,x,y+4.6,z).rotation.set(-1.5708,0,0);box(sc,5.1,1.1,1.6,huts,x,y+2.5,z);box(sc,2,.15,w+8,0xa98d66,x-6,y+.3,z);
 if(R()<.4){box(sc,3,1.2,2,0x6b4a2b,x+5,y+.8,z);box(sc,3.6,.2,2.8,0xb5312f,x+5,y+3,z);person(sc,x+5,y,z+2)}}
function land(x,z,r){cyl(sc,r,2,0x6f8f48,x,0,z);cyl(sc,r+2,1,0xb59a6a,x,0,z);
 for(let j=0;j<r*.3*DEN[Q];j++){const q=R()*7,d=R()*r*.85;plant(x+Math.cos(q)*d,1,z+Math.sin(q)*d,z>2000)}
 for(let j=0;j<7*DEN[Q];j++){const q=R()*7;part('s',0x5a9a35,x+Math.cos(q)*(r+4),.55,z+Math.sin(q)*(r+4),1+R()*2,.18,1+R()*2,R()*3)}
 if(r>27&&z<2100){hut(x-6,1,z);hut(x+7,1,z+8)}isles.push([x,z,r+2])}
function banks(){const done=[];for(const q of ROUTE)for(let j=1;j<q.length;j++){const a=N[q[j-1]],b=N[q[j]],key=q[j-1]+'-'+q[j];if(done.includes(key))continue;done.push(key);
 const dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz);for(let d=80;d<l;d+=95)for(const side of[-1,1]){const x=a[0]+dx*d/l-dz/l*side*170,z=a[1]+dz*d/l+dx/l*side*170,r=30+R()*16;
  const clear=ROUTE.every(q2=>q2.every((n,i)=>{if(!i)return 1;const c=N[q2[i-1]],e=N[n],ex=e[0]-c[0],ez=e[1]-c[1],t=cl(((x-c[0])*ex+(z-c[1])*ez)/(ex*ex+ez*ez),0,1);return Math.hypot(x-c[0]-ex*t,z-c[1]-ez*t)>r+100}));
  if(clear&&W3.every(p=>Math.hypot(x-p[0],z-p[1])>r+110))land(x,z,r)}
 for(let d=150;d<l;d+=230){const x=a[0]+dx*d/l-dz/l*75,z=a[1]+dz*d/l+dx/l*75,n=box(sc,2.4,.9,9,0x4a3322,x,.5,z);n.rotation.y=R()*3;person(sc,x,.8,z);isles.push([x,z,3])}}}
const dot=tex(64,64,q=>{const g=q.createRadialGradient(32,32,2,32,32,31);g.addColorStop(0,'#fff');g.addColorStop(1,'#fff0');q.fillStyle=g;q.fillRect(0,0,64,64)});
const sprite=(o,w,h)=>{const m=new T.Sprite(new T.SpriteMaterial(Object.assign({map:dot,transparent:true,depthWrite:false},o)));m.scale.set(w,h,1);sc.add(m);return m};
let RT,trail=[],trT=0;const mirror=new T.PerspectiveCamera(),clipY=new T.Plane(new T.Vector3(0,1,0),-.4),SZ=new T.Vector2();
let reflectFrame=0;
function reflect(){const U=water.material.uniforms;ren.getDrawingBufferSize(SZ);U.res.value.copy(SZ);const mobile=MOBILE;U.rk.value=(!mobile&&Q>=2)?1:0;if(mobile||Q<2)return;const scale=(mobile ? (Q==1?.22:.32) : .5),w=Math.max(256,Math.floor(SZ.x*scale)),h=Math.max(160,Math.floor(SZ.y*scale));
 if(!RT)RT=new T.WebGLRenderTarget(w,h);else if(RT.width!=w||RT.height!=h)RT.setSize(w,h);
 mirror.copy(cam);mirror.position.y=-cam.position.y;const k=G.cam==2?50:8,fx=Math.sin(G.ch+orb),fz=Math.cos(G.ch+orb);mirror.lookAt(G.x+fx*k,-(G.cam==2?7:3),G.z+fz*k);
 water.visible=false;ren.clippingPlanes=[clipY];ren.setRenderTarget(RT);ren.render(sc,mirror);ren.setRenderTarget(null);ren.clippingPlanes=[];water.visible=true;U.refl.value=RT.texture}
function wakeTrail(fx,fz){const U=water.material.uniforms,p=new T.Vector2(G.x-fx*14,G.z-fz*14);if(!trail.length||G.t<trT-1)trail=Array.from({length:20},()=>p.clone());if(Math.abs(G.t-trT)>.28){trT=G.t;trail.unshift(p.clone());trail.length=20}
 U.trail.value.forEach((v,i)=>v.copy(i?trail[i]:p))}
function fx2(fx,fz){wakeTrail(fx,fz);lod();const hi=G.vt2;sunL.target.position.set(G.x,0,G.z);sunL.position.set(G.x+(G.vn==3?180:hi?-180:-100),hi?55:150,G.z+80);const n=G.vn==1,storm=G.vw==4;
 for(const c of clouds){c.m.position.set(G.x+c.x,c.y,G.z+c.z)}moon.position.set(G.x-300,190,G.z+500);
 if(puffs.length<12&&G.t-(G.fxT||0)>.22){G.fxT=G.t;const smoke=R()<.5,len=30+P.cur*.6,top=2.9+(L[P.cur].d+1)*2.4+4,d=smoke?-len*.25:len/2+2,m=sprite({color:smoke?0x777777:0xffffff,opacity:.6},2,2);
  m.position.set(G.x+fx*d+(smoke?0:(R()-.5)*8),smoke?top:1,G.z+fz*d);if(smoke||Math.abs(G.v)>4)puffs.push({m,up:smoke?.12:.04,t:1});else sc.remove(m)}
 puffs=puffs.filter(p=>{p.t-=.018;p.m.position.y+=p.up;p.m.scale.multiplyScalar(1.025);p.m.material.opacity=p.t*.5;if(p.t>0)return 1;sc.remove(p.m);p.m.material.dispose();return 0});
 if(storm){if(R()<.006){bolt=8;tone(45,1.2,.25)}hemi.intensity=bolt>0?(bolt--%3?2.2:.4):n?.25:.45}}
function build(){trail=[];if(sc)sc.traverse(o=>{if(o.isInstancedMesh)o.dispose();if(o.geometry)o.geometry.dispose();for(const m of[].concat(o.material||[]))if(m.map)m.map.dispose()});bank={};clouds=[];puffs=[];ren.setPixelRatio(Math.min(devicePixelRatio,PR[Q],MOBILE?.9:1.15));sc=new T.Scene();cam=new T.PerspectiveCamera(62,innerWidth/innerHeight,1,1600);people=[];wake=[];traffic=[];isles=[];WIN=[];
 hemi=new T.HemisphereLight(0xe0f0ff,0x4a5535,.75);sunL=new T.DirectionalLight(0xffdfa8,.9);sunL.position.set(-100,90,60);lamp=new T.SpotLight(0xffe6a0,0,210,Math.PI/5,0.55,1.4);lamp.castShadow=false;sc.add(hemi,sunL,lamp,lamp.target);chunks={};
 ren.shadowMap.enabled=!MOBILE&&Q>=2;ren.shadowMap.type=T.PCFSoftShadowMap;sunL.castShadow=!MOBILE&&Q>=2;const sz=[0,0,512,768][Q];sunL.shadow.mapSize.set(sz,sz);sunL.shadow.bias=-.001;Object.assign(sunL.shadow.camera,{left:-110,right:110,top:110,bottom:-110,near:10,far:600});sunL.shadow.camera.updateProjectionMatrix();
 const wg=new T.PlaneGeometry(1600,1600,SEG[Q],SEG[Q]);wg.rotateX(-Math.PI/2);water=add(sc,wg,water_mat(),0,0,0);water.frustumCulled=false;
 huts=winTex('#6b5640',3);TIN=new T.MeshPhongMaterial({shininess:40,map:tex(128,64,q=>{for(let i=0;i<128;i+=8){q.fillStyle=i%16?'#9aa4a8':'#727c80';q.fillRect(i,0,8,64)}q.fillStyle='#9a4a2466';for(let i=0;i<14;i++)q.fillRect(R()*120,R()*56,5+R()*14,4+R()*18)})});
 ['ঢাকা সদরঘাট',...D.map(d=>d[0])].forEach((n,i)=>ghat(n,W3[i][0],W3[i][1],i));
 for(let k=0;k<1500&&isles.length<170;k++){const x=R()*3500-1100,z=R()*3600-180,r=14+R()*26;
  const near=(a,b)=>{const dx=b[0]-a[0],dz=b[1]-a[1],t=cl(((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz||1),0,1);return Math.hypot(x-a[0]-dx*t,z-a[1]-dz*t)<r+100};
  if(W3.some(p=>Math.hypot(x-p[0],z-p[1])<r+130)||ROUTE.some(q=>q.some((n,j)=>j&&near(N[q[j-1]],N[n]))))continue;
  land(x,z,r)}
 banks();

 for(let k=0;k<6;k++){const m=launch(cols[k],3+k,L[k+3].n);m.scale.setScalar(.75);traffic.push({m,cx:W3[k+1][0]+90,cz:W3[k+1][1]-140,a:k})}
 me=launch(cols[P.col],P.cur,P.nm[P.cur]||L[P.cur].n);
 const a=[];for(let i=0;i<1400;i++){const x=R()*140-70,y=R()*60,z=R()*140-70;a.push(x,y,z,x+.3,y+2.2,z)}
 const rg=new T.BufferGeometry();rg.setAttribute('position',new T.Float32BufferAttribute(a,3));rainL=new T.LineSegments(rg,new T.LineBasicMaterial({color:0xcfe0f0,transparent:true,opacity:.55}));rainL.frustumCulled=false;sc.add(rainL);
 const st=[];for(let i=0;i<500;i++){const q=R()*7,y=60+R()*400;st.push(Math.cos(q)*900,y,Math.sin(q)*900)}
 const sg=new T.BufferGeometry();sg.setAttribute('position',new T.Float32BufferAttribute(st,3));stars=new T.Points(sg,new T.PointsMaterial({color:0xffffff,size:1.8,sizeAttenuation:false,fog:false}));stars.frustumCulled=false;sc.add(stars);
 flora();sc.traverse(o=>{if(o.isMesh&&!o.isInstancedMesh&&o!==water&&!o.material.transparent&&!o.material.isMeshBasicMaterial){o.castShadow=o.receiveShadow=true}});for(let i=0;i<36;i++){const q=R()*7,d=250+R()*600;clouds.push({x:Math.cos(q)*d,y:90+R()*120,z:Math.sin(q)*d,m:sprite({fog:false},120+R()*160,30+R()*35)})}
 moon=sprite({color:0xfff6d0,fog:false},55,55);G.vn=night?1:0;G.vw=wx;setSky()}
$('go').onclick=()=>{if(P.fuel<30||P.hp<20)return say('আগে মেরামত ও তেল ভরুন');
 G={x:14,z:0,h:0,r:0,v:0,g:3,s:0,o:[],ap:0,ff:1,cam:0,lt:night,pause:0,t:0,hit:0,pax:0,note:''};show('game');build();ui()};
function end(ok){let m='যাত্রা বাতিল';if(ok){const pay=fare(dest)*(.5+P.hp/200);P.cash+=pay;P.earn+=pay;P.trips++;P.best=[...(P.best||[]),[`${placeName(origin)} → ${D[dest][0]}`,pay]].sort((a,b)=>b[1]-a[1]).slice(0,10);m='ঘাটে ভিড়েছে! আয় '+tk(pay)}G=null;say(m);show('port');menu()}
function bump(d){if(G.hit>0)return;G.hit=2;P.hp-=d*(roof?1.5:1);G.v*=-.3;tone(60,.4,.3)}
function step(dt){const l=L[P.cur],p=W3[dest+1],cap=l.c;G.t+=dt;G.hit-=dt;
 if(G.pax<cap){G.pax=Math.min(cap,G.pax+cap*dt/7);if(people.length<14&&R()<dt*8)people.push({m:person(sc,0,0,0),t:0,a:R()*30-15});G.v=0;G.g=3;G.note='যাত্রী উঠছে '+(G.pax|0)+'/'+cap}
 else{const dx=p[0]+14-G.x,dz=p[1]-G.z,dist=Math.hypot(dx,dz);
  G.note=dist<120?'সবুজ জায়গায় ঘাটের পাশাপাশি রেখে STOP দিন':'';
  if(G.ap){const rt=activeRoute;G.wp=G.wp||1;let tx=dx,tz=dist>90?dz-60:dz;
   if(G.wp<=rt.length-1){const last=G.wp==rt.length-1,n=N[rt[G.wp]];tx=n[0]+(last?60:90)-G.x;tz=n[1]-(last?140:0)-G.z;if(Math.hypot(tx,tz)<(last?45:110)||dist<60)G.wp++}
   const end=G.wp>rt.length-1,want=Math.atan2(!end||dist>25?tx:0,!end||dist>25?tz:1),e=Math.atan2(Math.sin(want-G.h),Math.cos(want-G.h));G.r=cl(-e*2,-1,1);G.g=!end||dist>130?0:dist>60?1:Math.abs(dz)>8?2:3;ui()}
  else if(grab==null)G.r*=1-dt*.5;
  const t=(P.fuel>0?GV[G.g]:0)*(l.v+P.up)*2;G.v+=(t-G.v)*dt*(G.g==3?.9:.5);
  G.h-=G.r*dt*.7*(G.v<0?-1:1)*Math.min(1,Math.abs(G.v)/8+(G.g==3?0:.25));G.x+=Math.sin(G.h)*G.v*dt;G.z+=Math.cos(G.h)*G.v*dt;
  P.fuel=Math.max(0,P.fuel-Math.abs(G.v)*dt*.01);
  const fx=Math.sin(G.h),fz=Math.cos(G.h);
  for(const q of[14,0,-13]){const a=G.x+fx*q,b=G.z+fz*q;
   for(const w of W3)if(a-w[0]<7&&a-w[0]>-50&&Math.abs(b-w[1])<60){const push=7-(a-w[0]);G.x+=Math.min(push,1);if(Math.abs(G.v)>5)bump(8)}
   for(const o of isles){const d=Math.hypot(a-o[0],b-o[1]);if(d<o[2]+4){G.x+=(a-o[0])/d*.6;G.z+=(b-o[1])/d*.6;if(Math.abs(G.v)>3)bump(10)}}for(const o of traffic){const dx=a-o.m.position.x,dz=b-o.m.position.z,d=Math.hypot(dx,dz);if(d<11){G.x+=dx/d*.6;G.z+=dz/d*.6;if(Math.abs(G.v)>3)bump(10)}}}
  if(Math.abs(dx)<9&&Math.abs(dz)<20){if(Math.abs(fz)<.85)G.note='লঞ্চ ঘাটের সমান্তরাল করুন';else if(Math.abs(G.v)<2&&G.g==3){P.hp=Math.max(P.hp,1);return end(1)}}
  if(P.fuel<=0)G.note='তেল শেষ! ⏸ চেপে ঘাটে ফিরুন'}
 if(P.hp<=0){P.hp=15;return end(0)}
 for(const q of people){q.t+=dt;const k=Math.min(1,q.t/1.6);q.m.position.set(1+(G.x-1)*k,2.3+k*.4,q.a+(G.z-q.a)*k)}
 people=people.filter(q=>q.t<1.6||(sc.remove(q.m),0))}
function draw(){const w=$('game').clientWidth,h=$('game').clientHeight;if($('c').width!=Math.floor(w*ren.getPixelRatio())||$('c').height!=Math.floor(h*ren.getPixelRatio())){ren.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
 const t=G.t,fx=Math.sin(G.h),fz=Math.cos(G.h),profiles=[[72,36,0,8],[-58,25,0,8],[68,30,Math.PI/2,8],[8,130,0,50],[-6,17,0,8]],[bk,up,side,look]=profiles[G.cam]||profiles[0];
 const U=water.material.uniforms,a=U.amp.value,H=(q,r)=>waveH(G.x+fx*q+fz*r,G.z+fz*q-fx*r,t,a);
 me.position.set(G.x,H(0,0)*.7,G.z);me.rotation.set((H(-14,0)-H(14,0))/45,G.h,(H(0,5)-H(0,-5))/22+G.r*G.v*.002,'YXZ');
 U.t.value=t;U.boat.value.set(G.x,G.z,fx,fz);U.spd.value=Math.min(1,Math.abs(G.v)/18);
 stars.position.set(G.x,0,G.z);const la=G.h+(G.lyaw||0),lx=Math.sin(la),lz=Math.cos(la);lamp.position.set(G.x+lx*7,10,G.z+lz*7);lamp.target.position.set(G.x+lx*150,1,G.z+lz*150);G.lk=(G.lk||0)+((G.vn&&G.lt?1:0)-(G.lk||0))*(G.pause?1:.08);lamp.intensity=3.4*G.lk;U.sl.value=G.lk;if(!me.beam){const b=me.beam=add(me,new T.ConeGeometry(19,92,28,1,true),new T.MeshBasicMaterial({color:0xffefb0,transparent:true,opacity:.16,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide}),0,7,45);b.rotation.x=-1.48}me.beam.rotation.y=G.lyaw||0;me.beam.visible=G.lk>.02;me.beam.material.opacity=.16*G.lk;
 for(const o of traffic){const a=o.a+t*.07;o.m.position.set(o.cx+Math.cos(a)*55,0,o.cz+Math.sin(a)*40);o.m.rotation.y=Math.atan2(-Math.sin(a)*55,Math.cos(a)*40)}
 water.position.set(Math.round(G.x/8)*8,0,Math.round(G.z/8)*8);
 if(!sc.zone){sc.zone=add(sc,new T.PlaneGeometry(15,38),new T.MeshBasicMaterial({color:0x35e06a,transparent:true,opacity:.35}),W3[dest+1][0]+14,.8,W3[dest+1][1]);sc.zone.rotation.x=-1.57}
 if(G.vw==1||G.vw==4||G.vw==5){const q=rainL.geometry.attributes.position;for(let i=0;i<q.count;i+=2){let y=q.getY(i)-1.4;if(y<0)y+=60;q.setY(i,y);q.setY(i+1,y+2.2)}q.needsUpdate=true;rainL.position.set(G.x,0,G.z)}
 const gd=Math.hypot(W3[dest+1][0]-G.x,W3[dest+1][1]-G.z);if(G.ch==null)G.ch=G.h;G.ch+=Math.atan2(Math.sin(G.h-G.ch),Math.cos(G.h-G.ch))*(G.cam==2?1:.05);cam.position.lerp(V.set(G.x-Math.sin(G.ch+orb+side)*bk*zm*Math.cos(orbV),up*zm*(gd<130?1.15:1)+Math.sin(orbV)*bk*zm,G.z-Math.cos(G.ch+orb+side)*bk*zm*Math.cos(orbV)),cam.position.lengthSq()?.15:1);cam.lookAt(G.x+Math.sin(G.ch+orb+side)*look, (G.cam==3?7:3)+Math.sin(orbV)*18,G.z+Math.cos(G.ch+orb+side)*look);fx2(fx,fz);reflect();ren.render(sc,cam)}
function hud(){const p=W3[dest+1],d=remain()/13;
 $('info').innerHTML=`গন্তব্য: <b>${D[dest][0]}</b><br>${d.toFixed(1)} কিমি বাকি · যাত্রী ${G.pax|0}<br>${(Math.abs(G.v)/2).toFixed(1)} নট · ${GN[G.g]} · হাল ${P.hp|0}% · তেল ${P.fuel|0}%`;
 $('m2').textContent=tk(P.cash);const meta=$('topStats');if(meta)meta.textContent=`FUEL ${P.fuel|0}%  ·  HULL ${P.hp|0}%`;$('wh').style.transform=`rotate(${G.r*150}deg)`;$('msg').textContent=G.note;$('msg').hidden=!G.note;
 mini()}
const NAMES=()=>['ঢাকা',...D.map(d=>d[0])];
const remain=()=>{const r=activeRoute;let i=Math.min(G.wp||1,r.length-1),n=N[r[i]],d=Math.hypot(n[0]-G.x,n[1]-G.z);for(;i<r.length-1;i++)d+=Math.hypot(N[r[i+1]][0]-N[r[i]][0],N[r[i+1]][1]-N[r[i]][1]);return d};
const rlen=i=>{const r=routeFor(origin,i+1);return r.reduce((a,n,j)=>j?a+Math.hypot(N[n][0]-N[r[j-1]][0],N[n][1]-N[r[j-1]][1]):0,0)/13};
function river(m,pts,w,seed=1){const P2=[pts[0]];for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i],dx=b[0]-a[0],dz=b[1]-a[1];for(const t of[.25,.5,.75,1]){const o=t<1?Math.sin(t*9+i*seed)*.055:0;P2.push([a[0]+dx*t-dz*o,a[1]+dz*t+dx*o])}}
 for(const[c,e]of[['#8d9a72',14],['#5f9196',0]]){m.strokeStyle=c;m.lineWidth=w+e;m.beginPath();P2.forEach((p,i)=>m[i?'lineTo':'moveTo'](...p));m.stroke()}}
function world(m,w,h,v,u,labels,dash){m.setTransform(1,0,0,1,0,0);m.fillStyle='#38492c';m.fillRect(0,0,w,h);m.setTransform(v.k,0,0,v.k,w/2-v.x*v.k,h/2-v.z*v.k);m.lineCap=m.lineJoin='round';
 for(let i=0;i<500;i++){const x=-1400+(i*7919%4300),z=-500+(i*3571%4300);m.fillStyle=['#43552f66','#4d5c3566','#2f402666','#6a6a3c55'][i%4];m.beginPath();m.ellipse(x,z,40+i%7*14,25+i%5*10,i,0,7);m.fill()}
 m.fillStyle='#3d6d8c';m.beginPath();m.moveTo(-1600,3050);{const q=[[-600,2880],[-200,2700],[100,2780],[450,2560],[750,2580],[1200,2330],[1400,2000],[1650,1880],[1900,2150],[2050,2600],[2250,3100],[2420,3600],[2700,4600]];for(let i=0;i<q.length-1;i++)m.quadraticCurveTo(...q[i],(q[i][0]+q[i+1][0])/2,(q[i][1]+q[i+1][1])/2);m.lineTo(-1600,4600);m.fill();
  const g=m.createRadialGradient(950,2150,100,950,2150,900);g.addColorStop(0,'#b9b08acc');g.addColorStop(1,'#b9b08a00');m.save();m.clip();m.fillStyle=g;m.fillRect(0,1200,2000,2000);m.restore()}
 const L2=(a)=>a.map(LL);
 river(m,L2([[24.0,89.75],[23.75,89.95],[23.45,90.3],[23.23,90.6]]),70,2);
 river(m,[N[0],N[13],N[1]],45);river(m,[LL([23.95,90.85]),N[13]],60,3);river(m,[LL([23.9,90.35]),N[0],LL([23.9,90.55])],22);
 river(m,[N[1],N[14],LL([22.55,90.85]),LL([22.25,91.35]),LL([21.9,91.4])],150,2);
 river(m,[N[14],N[2],N[3],N[6]],40,4);river(m,[N[2],N[7],LL([22.2,89.9]),LL([21.75,89.85])],36,5);river(m,[N[3],N[8],LL([21.8,90.0])],28,6);
 river(m,[N[14],N[4],N[9],LL([22.05,90.5]),LL([21.8,90.55])],65,7);river(m,[N[4],N[10],N[5],N[11]],45,8);
 for(const q of[[[23.3,90.6],[23.05,90.15],[22.85,89.9]],[[23.0,90.5],[22.9,90.2],[22.58,89.97]],[[22.7,90.37],[22.45,90.15],[22.16,90.12]],[[22.36,90.33],[22.15,90.4],[21.85,90.35]],[[22.58,89.97],[22.4,89.65],[21.75,89.55]],[[22.42,90.55],[22.2,90.35],[21.9,90.2]]])river(m,L2(q),16,9);
 for(const[la,lo,a,b]of[[22.35,91.06,60,140],[22.49,91.45,45,130],[22.18,90.93,40,100],[22.5,90.72,60,260],[22.0,90.7,45,70],[21.95,91.0,50,40]]){const p=LL([la,lo]);m.fillStyle='#4a5c33';m.strokeStyle='#8d9a72';m.lineWidth=10;m.beginPath();m.ellipse(p[0]+(a>44&&lo>91.3?0:55),p[1],a,b,-.4,0,7);m.stroke();m.fill()}
 m.fillStyle='#d5e4cfcc';m.font=`italic ${15*u/v.k}px serif`;for(const[t,la,lo]of[['পদ্মা',23.5,90.15],['মেঘনা',23.0,90.72],['মেঘনা মোহনা',22.62,90.95],['তেঁতুলিয়া',22.15,90.55],['বলেশ্বর',22.05,89.8],['সুন্দরবন',22.0,89.5],['বঙ্গোপসাগর',21.6,90.8]])m.fillText(t,...LL([la,lo]));
 const path=r=>{m.beginPath();r.forEach((n,i)=>m[i?'lineTo':'moveTo'](...N[n]))};
 path(activeRoute);m.strokeStyle='#0009';m.lineWidth=7*u/v.k;m.stroke();m.setLineDash([10*u/v.k,7*u/v.k]);m.lineDashOffset=-dash*u/v.k;m.strokeStyle='#ffe14d';m.lineWidth=3.5*u/v.k;m.stroke();m.setLineDash([]);
 const nm=NAMES();W3.forEach((p,i)=>{const on=i==dest+1,r=(on||!i?7:5)*u/v.k;m.fillStyle=!i?'#28c76f':'#e02f3a';m.strokeStyle='#fff';m.lineWidth=2*u/v.k;m.beginPath();m.arc(p[0],p[1],r,0,7);m.fill();m.stroke();
  if(labels){m.font=`700 ${13*u/v.k}px sans-serif`;m.strokeStyle='#000c';m.lineWidth=3.5*u/v.k;m.fillStyle=on?'#ffe14d':'#fff';const x=p[0]+9*u/v.k,z=p[1]+4*u/v.k;m.strokeText(nm[i],x,z);m.fillText(nm[i],x,z)}});
 if(G&&G.x!=null){m.save();m.translate(G.x,G.z);m.rotate(Math.PI-G.h);m.scale(u/v.k,u/v.k);m.fillStyle='#ffb000';m.strokeStyle='#000';m.lineWidth=1.5;m.beginPath();m.moveTo(0,-11);m.lineTo(7,8);m.lineTo(0,4);m.lineTo(-7,8);m.closePath();m.fill();m.stroke();m.restore()}}
let mt=0;function mini(){const c=$('map'),g=$('game'),a=$('info'),top=a.offsetTop+a.offsetHeight+6,size=g.clientWidth>g.clientHeight?cl($('wh').offsetTop-top-4,64,112):112;
 Object.assign(c.style,{width:size+'px',height:size+'px',left:'8px',top:top+'px',borderRadius:'50%'});if(c.width!=224)c.width=c.height=224;if(mt++%6==0)world(c.getContext('2d'),224,224,{x:G.x,z:G.z,k:.3},2,0,mt)}
const wm=document.createElement('div');wm.style.cssText='position:fixed;inset:0;z-index:60;display:none;background:#243020;touch-action:none';
wm.innerHTML='<canvas id="wc" style="width:100%;height:100%;touch-action:none"></canvas><button id="wx0" style="position:absolute;right:10px;top:calc(10px + env(safe-area-inset-top,0px));background:#b81f2b;color:#fff;border:0;border-radius:8px;padding:10px 14px">✕ ম্যাপ বন্ধ</button><div style="position:absolute;right:10px;bottom:20px;display:flex;gap:8px"><button id="wzi">＋</button><button id="wzo">－</button><button id="wzm">আমার লঞ্চ</button></div><div id="wd" style="position:absolute;left:10px;bottom:20px;max-width:55%;background:#000a;color:#fff;padding:8px 10px;border-radius:8px;font-size:14px"></div>';document.body.append(wm);
const view={x:450,z:1600,k:.2},mp=new Map();let mo=0,moved=0,pd=0,dd=0;
const zoom=f=>view.k=cl(view.k*f,.08,2.5);
function frame(){if(!mo)return;const c=$('wc'),r=Math.min(devicePixelRatio,2),w=c.clientWidth*r|0,h=c.clientHeight*r|0;if(c.width!=w||c.height!=h){c.width=w;c.height=h}
 world(c.getContext('2d'),w,h,{x:view.x,z:view.z,k:view.k*r},r,1,dd+=.4);$('wd').textContent=`${placeName(origin)} → ${D[dest][0]} · নদীপথে প্রায় ${rlen(dest)|0} কিমি`+(G?` · বাকি ${remain()/13|0} কিমি`:'');requestAnimationFrame(frame)}
function openMap(){if(mo)return;mo=1;wm.style.display='block';view.k=cl(Math.min(innerWidth/3000,innerHeight/3500),.08,2.5);view.x=450;view.z=1600;if(G)G.pause=1;frame()}
$('wx0').onclick=()=>{mo=0;wm.style.display='none';if(G)G.pause=0};$('wzi').onclick=()=>zoom(1.4);$('wzo').onclick=()=>zoom(1/1.4);$('wzm').onclick=()=>{const p=G?[G.x,G.z]:W3[0];view.x=p[0];view.z=p[1];view.k=.6};
const wc2=$('wc');wc2.onpointerdown=e=>{mp.set(e.pointerId,[e.clientX,e.clientY]);if(mp.size==1)moved=0;wc2.setPointerCapture(e.pointerId)};
wc2.onpointermove=e=>{const o=mp.get(e.pointerId);if(!o)return;const dx=e.clientX-o[0],dy=e.clientY-o[1];moved+=Math.abs(dx)+Math.abs(dy);mp.set(e.pointerId,[e.clientX,e.clientY]);
 if(mp.size==1){view.x=cl(view.x-dx/view.k,-1200,2700);view.z=cl(view.z-dy/view.k,-300,3700)}else{const[a,b]=[...mp.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pd)zoom(d/pd);pd=d;moved=99}};
wc2.onpointerup=wc2.onpointercancel=e=>{mp.delete(e.pointerId);pd=0;if(G||moved>10||e.type!='pointerup')return;const x=view.x+(e.clientX-innerWidth/2)/view.k,z=view.z+(e.clientY-innerHeight/2)/view.k,i=W3.findIndex(p=>Math.hypot(p[0]-x,p[1]-z)<28/view.k);if(i>0){dest=i-1;menu()}};
wc2.onwheel=e=>zoom(e.deltaY<0?1.15:1/1.15);
function drawRoute(){let c=$('rt');if(!c){c=document.createElement('canvas');c.id='rt';c.width=c.height=640;c.style.cssText='width:min(100%,360px);align-self:center;border-radius:14px;flex:none';$('dst').after(c);c.onclick=openMap}
 world(c.getContext('2d'),640,640,{x:450,z:1600,k:.18},1.7,1,0)}
const vp=document.querySelector('meta[name=viewport]');if(vp&&!vp.content.includes('viewport-fit'))vp.content+=',viewport-fit=cover';
$('map').onclick=openMap;
let last=0,et=0,ht=0;function loop(n){requestAnimationFrame(loop);const gap=n-last;if(S.fps==30&&gap<32)return;last=n;const dt=Math.min(.05,gap/1000);
if(!G||G.pause||document.hidden||getComputedStyle($('turn')).display!='none')return;for(let i=0;i<G.ff&&G;i++)step(dt);if(!G)return;draw();if(n-ht>200){ht=n;hud()}if(n-et>450&&ac&&Math.abs(G.v)>1){et=n;tone(38+Math.abs(G.v)*2,.3,.04)}}
requestAnimationFrame(loop);
