const $=s=>document.querySelector(s), messages=$("#messages"), welcome=$("#welcome");
let chats=[], current=[];
function addMessage(role,text){const row=document.createElement("div");row.className="message "+role; if(role==="assistant"){const img=document.createElement("img");img.src="rs-ai-logo.jpg";img.className="avatar";img.alt="RS AI";row.append(img)}const b=document.createElement("div");b.className="bubble";b.textContent=text;row.append(b);messages.append(row);$("#chat").scrollTop=$("#chat").scrollHeight;return b}
function newChat(){current=[];messages.innerHTML="";welcome.hidden=false;$("#prompt").focus()}
$("#newChat").onclick=newChat;$("#menuBtn").onclick=()=>$(".sidebar").classList.toggle("open");
document.querySelectorAll("[data-prompt]").forEach(b=>b.onclick=()=>{ $("#prompt").value=b.dataset.prompt; $("#composer").requestSubmit() });
function saveHistory(text){const title=text.slice(0,32);chats.unshift(title);chats=chats.slice(0,12);$("#history").innerHTML="";chats.forEach(t=>{const b=document.createElement("button");b.textContent="◦ "+t;b.onclick=()=>{};$("#history").append(b)})}
async function send(text){welcome.hidden=true;current.push({role:"user",content:text});addMessage("user",text);saveHistory(text);const out=addMessage("assistant","একটু অপেক্ষা করুন…");
try{
 const launchMatch=text.match(/(?:ওপেন|খোলো|চালু করো|open|launch)\\s+(.+)/i);
 if(launchMatch && window.Capacitor?.isNativePlatform?.()){
   const wanted=launchMatch[1].trim().toLowerCase();
   const apps=await window.RSNative.listApps();
   const found=apps.find(a=>a.name.toLowerCase().includes(wanted) || wanted.includes(a.name.toLowerCase()));
   if(found){await window.RSNative.openApp(found.packageName);out.textContent=found.name+" খোলার চেষ্টা করেছি।";current.push({role:"assistant",content:out.textContent});return;}
 }
const res=await fetch((window.RS_AI_API_BASE||"")+"/api/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({messages:current})});if(!res.ok)throw new Error("API unavailable");const data=await res.json();const answer=data.reply||"উত্তর পাওয়া যায়নি।";out.textContent=answer;current.push({role:"assistant",content:answer})}
catch(e){out.textContent="এখনো AI সার্ভার সংযুক্ত করা হয়নি। ওয়েব/অ্যাপের চ্যাট ইন্টারফেস প্রস্তুত আছে। চালু করতে server/.env ফাইলে AI provider-এর API key যোগ করে সার্ভার চালু করতে হবে।";}
}
$("#composer").addEventListener("submit",e=>{e.preventDefault();const v=$("#prompt").value.trim();if(!v)return;$("#prompt").value="";send(v)});
$("#prompt").addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();$("#composer").requestSubmit()}});
