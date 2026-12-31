/* RS AI: অ্যাকাউন্ট পেজ। বিদ্যমান প্রোফাইল, সাইন ইন ও VIP ফাংশনই ব্যবহার করে। */
(()=>{
const raw=k=>{try{return localStorage.getItem(k)||''}catch(e){return ''}};
const css=document.createElement('style');css.textContent=`
#rsac{position:fixed;inset:0;z-index:20;display:none;overflow:auto;background:radial-gradient(120% 50% at 50% 0,#1b2b5c,#090b14 70%);color:#eef1ff;padding:calc(14px + env(safe-area-inset-top)) 16px calc(28px + env(safe-area-inset-bottom))}
#rsac.on{display:block}#rsac .w{max-width:520px;margin:auto}
#rsac button{width:auto;margin:0;border-radius:12px;border:1px solid #333d5c;background:#171c2e;color:#eef1ff;padding:12px 16px}
#rsac .hd{display:flex;gap:14px;align-items:center;margin:14px 0}
#rsac img{width:84px;height:84px;border-radius:50%;object-fit:cover;border:3px solid #4d7cff;box-shadow:0 0 18px #4d7cff66;flex:none}
#rsac h2{margin:0;font-size:21px;overflow-wrap:anywhere}#rsac .m1{color:#a3abc7;font-size:13px;overflow-wrap:anywhere}
#rsac .tag{display:inline-block;margin-top:6px;padding:3px 10px;border-radius:20px;background:#2a3046;font-size:12px}
#rsac .tag.vip{background:#f4c04e;color:#201600}
#rsac .c{background:#121729cc;border:1px solid #29324f;border-radius:18px;padding:6px 16px;margin:12px 0}
#rsac .c h3{font-size:15px;margin:10px 0 4px}
#rsac .r{display:flex;justify-content:space-between;gap:14px;padding:11px 0;border-top:1px solid #222a42;font-size:14px}
#rsac .r span:first-child{color:#a3abc7;flex:none}#rsac .r span:last-child{text-align:right;overflow-wrap:anywhere}
#rsac .act{display:grid;gap:10px;margin-top:14px}#rsac .act .main{background:#2f6bff;border-color:#2f6bff}
.rsacbtn{width:auto!important;margin:6px 0 0!important;padding:6px 12px!important;font-size:12px}`;
document.head.append(css);
const page=document.createElement('div');page.id='rsac';document.body.append(page);
const row=(k,id)=>`<div class="r"><span>${k}</span><span id="ac_${id}"></span></div>`;
page.innerHTML=`<div class="w"><button data-a="back">← ব্যাক</button>
<div class="hd"><img id="ac_img" alt="প্রোফাইল ছবি"><div><h2 id="ac_name"></h2><div class="m1" id="ac_mail"></div><span class="tag" id="ac_tag"></span></div></div>
<div class="c"><h3>অ্যাকাউন্ট তথ্য</h3>${row('ইমেইল','mail2')}${row('সাইন ইন','login')}${row('ইউজার আইডি','uid')}</div>
<div class="c"><h3>মেম্বারশিপ</h3>${row('স্ট্যাটাস','state')}${row('প্ল্যান','plan')}${row('মেয়াদ','until')}</div>
<div class="act"><button class="main" data-a="vip">মেম্বারশিপ দেখুন</button><button data-a="photo">ছবি বদলান</button><button data-a="name">নাম বদলান</button><button data-a="uid">ইউজার আইডি কপি</button><button data-a="in">Gmail দিয়ে সাইন ইন</button><button data-a="out">সাইন আউট</button></div></div>`;
const g=i=>document.getElementById('ac_'+i);
const nameBox=()=>document.querySelector('.rsp .rswho input');
function fill(){
 const A=window.Android,mail=A?.account?.()||'',vip=!!window.rsVipActive?.(),until=+raw('vipuntil')||0;
 g('img').src=document.querySelector('.rsp img')?.src||'rs-ai-logo.jpg';
 g('name').textContent=nameBox()?.value||A?.accountName?.()||raw('vipname')||'নাম দেওয়া নেই';
 g('mail').textContent=g('mail2').textContent=mail||'ইমেইল নেই';
 g('login').textContent=mail?'Gmail দিয়ে যুক্ত':A?.account?'সাইন ইন করা নেই':'শুধু অ্যাপে চলে';
 g('uid').textContent=raw('vipuid');
 const st=vip?'প্রিমিয়াম সক্রিয়':until&&until<Date.now()?'মেয়াদ শেষ':'ফ্রি';
 g('state').textContent=g('tag').textContent=st;g('tag').classList.toggle('vip',vip);
 g('plan').textContent=vip?raw('vipplan')||'VIP':'ফ্রি প্ল্যান';
 g('until').textContent=until?new Date(until).toLocaleDateString('bn-BD',{day:'numeric',month:'long',year:'numeric'}):'প্রযোজ্য নয়';
 page.querySelector('[data-a=in]').hidden=!A?.signIn||!!mail;
 page.querySelector('[data-a=out]').hidden=!A?.signOut||!mail}
let timer;
const close=()=>{page.classList.remove('on');clearInterval(timer)};
const open=()=>{document.getElementById('menu').classList.remove('on');fill();page.classList.add('on');clearInterval(timer);timer=setInterval(fill,2000)};
page.onclick=e=>{const a=e.target.closest('button')?.dataset.a,A=window.Android;if(!a)return;
 if(a==='back')close();
 if(a==='vip'){close();window.rsVip?.()}
 if(a==='photo')document.querySelector('.rsp input[type=file]')?.click();
 if(a==='name'){const i=nameBox(),v=i&&prompt('আপনার নাম',i.value);if(v?.trim()){i.value=v.trim();i.dispatchEvent(new Event('input'));fill()}}
 if(a==='uid')navigator.clipboard?.writeText(raw('vipuid')).then(()=>alert('কপি হয়েছে'),()=>alert('কপি করা যায়নি'));
 if(a==='in')A.signIn();
 if(a==='out'&&confirm('সাইন আউট করবেন?')){A.signOut();store('sync',false);window.rsAccount?.();fill()}};
const who=document.querySelector('.rsp .rswho');
if(who){const b=document.createElement('button');b.type='button';b.className='rsacbtn';b.textContent='অ্যাকাউন্ট দেখুন';b.onclick=open;who.append(b)}
const m=document.createElement('button');m.textContent='অ্যাকাউন্ট';m.onclick=open;document.getElementById('gear')?.before(m);
const back=window.rsBack;window.rsBack=()=>page.classList.contains('on')?(close(),true):!!back?.();
})();
