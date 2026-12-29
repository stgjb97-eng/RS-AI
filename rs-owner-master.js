(()=>{
'use strict';
const OWNER='stgjb97-eng', REPO='RS-AI', API='https://api.github.com';
const $=id=>document.getElementById(id);let token='',owner='';
const gate=$('rsOwnerGate'),status=$('rsOwnerStatus');
function say(t){status.textContent=t}
const loginBox=$('rsOwnerLogin'),workBox=$('rsOwnerWork'),card=gate.querySelector('.owner-card');
// Other app scripts or styles may hide or remove the login fields, so restore them.
function reveal(box,on){if(!box.isConnected)card.insertBefore(box,status);box.hidden=!on;
 if(!on){box.style.setProperty('display','none','important');return}
 [box,...box.querySelectorAll('label,input,textarea,button,p')].forEach(el=>{el.hidden=false;
  el.style.setProperty('display',el.tagName==='BUTTON'?'inline-block':'block','important');
  el.style.setProperty('visibility','visible','important');el.style.setProperty('opacity','1','important')})}
function show(){reveal(loginBox,!token||!owner);reveal(workBox,!!(token&&owner));gate.classList.add('show');gate.setAttribute('aria-hidden','false')}
function hide(){gate.classList.remove('show');gate.setAttribute('aria-hidden','true')}
// Hidden entry: press and hold the existing RS AI title for 5 seconds.
const title=$('nm'); if(title){let timer;const start=()=>{timer=setTimeout(show,5000)};const stop=()=>clearTimeout(timer);title.addEventListener('pointerdown',start);['pointerup','pointerleave','pointercancel'].forEach(e=>title.addEventListener(e,stop));title.title='';}
$('rsOwnerClose').onclick=hide;
async function gh(path,opts={}){const r=await fetch(API+path,{...opts,headers:{Accept:'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28',Authorization:'Bearer '+token,...(opts.headers||{})}});let d={};try{d=await r.json()}catch{}if(!r.ok)throw Error(d.message||('GitHub API error '+r.status));return d}
$('rsOwnerLoginBtn').onclick=async()=>{
 const u=$('rsOwnerUser').value.trim(),t=$('rsOwnerToken').value.trim();if(!u||!t){say('Username এবং Token দুটোই দিতে হবে।');return}
 token=t;say('GitHub অ্যাকাউন্ট যাচাই হচ্ছে…');$('rsOwnerLoginBtn').disabled=true;
 try{const me=await gh('/user');if(me.login.toLowerCase()!==OWNER.toLowerCase()||u.toLowerCase()!==OWNER.toLowerCase())throw Error('এই অ্যাকাউন্ট Owner হিসেবে অনুমোদিত নয়।');
 const repo=await gh('/repos/'+OWNER+'/'+REPO);if(!(repo.permissions?.admin||repo.permissions?.push))throw Error('এই repository-তে প্রয়োজনীয় write permission নেই।');
 owner=me.login;reveal(loginBox,false);reveal(workBox,true);$('rsOwnerWelcome').textContent='স্বাগতম, '+owner+' — Private repository access verified.';$('rsOwnerToken').value='';say('Owner login সফল হয়েছে। এখন নির্দেশ লিখতে পারো।');
 }catch(e){token='';say('লগইন ব্যর্থ: '+e.message)}finally{$('rsOwnerLoginBtn').disabled=false}
};
$('rsOwnerLogout').onclick=()=>{token='';owner='';reveal(workBox,false);reveal(loginBox,true);$('rsOwnerPrompt').value='';say('নিরাপদে Logout হয়েছে।')};
$('rsOwnerRun').onclick=async()=>{const prompt=$('rsOwnerPrompt').value.trim();if(!token||!prompt){say('আগে Owner login করো এবং নির্দেশ লেখো।');return}if(prompt.length>4000){say('নির্দেশ ৪০০০ অক্ষরের মধ্যে রাখো।');return}
 $('rsOwnerRun').disabled=true;say('GitHub Actions-এ কাজ পাঠানো হচ্ছে…');try{const r=await gh('/repos/'+OWNER+'/'+REPO);const branch=r.default_branch||'main';await gh('/repos/'+OWNER+'/'+REPO+'/actions/workflows/rs-master-agent.yml/dispatches',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({ref:branch,inputs:{prompt}})});say('নির্দেশ পাঠানো হয়েছে। Actions-এ কাজের অবস্থা দেখো: https://github.com/'+OWNER+'/'+REPO+'/actions');$('rsOwnerPrompt').value='';}catch(e){say('কাজ পাঠানো যায়নি: '+e.message+'\nToken-এর Actions: read/write ও Contents: read/write permission পরীক্ষা করো।')}finally{$('rsOwnerRun').disabled=false}
};
})();
