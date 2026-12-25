const $=s=>document.querySelector(s), messages=$("#messages"), welcome=$("#welcome");
let chats=[], current=[];
function addMessage(role,text){const row=document.createElement("div");row.className="message "+role; if(role==="assistant"){const img=document.createElement("img");img.src="rs-ai-logo.jpg";img.className="avatar";img.alt="RS AI";row.append(img)}const b=document.createElement("div");b.className="bubble";b.textContent=text;row.append(b);messages.append(row);$("#chat").scrollTop=$("#chat").scrollHeight;return b}
function newChat(){current=[];messages.innerHTML="";welcome.hidden=false;$("#prompt").focus()}
$("#newChat").onclick=newChat;$("#menuBtn").onclick=()=>$(".sidebar").classList.toggle("open");
document.querySelectorAll("[data-prompt]").forEach(b=>b.onclick=()=>{ $("#prompt").value=b.dataset.prompt; $("#composer").requestSubmit() });
function saveHistory(text){const title=text.slice(0,32);chats.unshift(title);chats=chats.slice(0,12);$("#history").innerHTML="";chats.forEach(t=>{const b=document.createElement("button");b.textContent="◦ "+t;b.onclick=()=>{};$("#history").append(b)})}
async function send(text){welcome.hidden=true;current.push({role:"user",content:text});addMessage("user",text);saveHistory(text);const out=addMessage("assistant","একটু অপেক্ষা করুন…");
try{
 const launchMatch=text.match(/(?:ওপেন|খোলো|চালু করো|open|launch)\s+(.+)/i);
 if(launchMatch && window.Capacitor?.isNativePlatform?.()){
   const wanted=launchMatch[1].trim().toLowerCase();
   const apps=await window.RSNative.listApps();
   const found=apps.find(a=>a.name.toLowerCase().includes(wanted) || wanted.includes(a.name.toLowerCase()));
   if(found){await window.RSNative.openApp(found.packageName);out.textContent=found.name+" খোলার চেষ্টা করেছি।";current.push({role:"assistant",content:out.textContent});return;}
 }
const res=await fetch((window.RS_AI_API_BASE||"")+"/api/chat",{method:"POST",headers:{"Content-Type":"application/json","X-RS-Provider":sessionStorage.getItem("rs_provider")||"gemini","X-RS-API-Key":sessionStorage.getItem("rs_api_key")||""},body:JSON.stringify({messages:current})});const raw=await res.text();let data;try{data=raw?JSON.parse(raw):{};}catch{throw new Error("সার্ভার JSON উত্তর দেয়নি। Render-এর Deploy Logs পরীক্ষা করুন।");}if(!res.ok)throw new Error(data.error||`সার্ভার সমস্যা (HTTP ${res.status})`);const answer=data.reply||"উত্তর পাওয়া যায়নি।";out.textContent=answer;current.push({role:"assistant",content:answer})}
catch(e){out.textContent="RS AI: "+(e.message||"সংযোগ করা যায়নি।")+" Settings থেকে API Key যাচাই করুন।";}
}
$("#composer").addEventListener("submit",e=>{e.preventDefault();const v=$("#prompt").value.trim();if(!v)return;$("#prompt").value="";send(v)});
$("#prompt").addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();$("#composer").requestSubmit()}});

// API settings: key is kept only in this browser tab's session storage.
const settingsModal=$("#settingsModal"), providerSelect=$("#provider"), keyInput=$("#apiKey"), keyHelp=$("#keyHelp"), keyLink=$("#keyLink"), keyStatus=$("#keyStatus");
function syncProviderHelp(){
 const gem=providerSelect.value==="gemini";
 keyHelp.textContent=gem?"Google AI Studio থেকে Gemini API Key তৈরি করুন।":"OpenAI Platform থেকে API Key তৈরি করুন।";
 keyLink.href=gem?"https://aistudio.google.com/app/apikey":"https://platform.openai.com/api-keys";
 keyLink.textContent=gem?"↗ Gemini API Key তৈরি করুন":"↗ OpenAI API Key তৈরি করুন";
}
$("#settingsBtn").onclick=()=>{providerSelect.value=sessionStorage.getItem("rs_provider")||"gemini";keyInput.value=sessionStorage.getItem("rs_api_key")||"";syncProviderHelp();settingsModal.hidden=false;};
$("#closeSettings").onclick=()=>settingsModal.hidden=true;
settingsModal.addEventListener("click",e=>{if(e.target===settingsModal)settingsModal.hidden=true});
providerSelect.onchange=syncProviderHelp;
$("#toggleKey").onclick=()=>{keyInput.type=keyInput.type==="password"?"text":"password";$("#toggleKey").textContent=keyInput.type==="password"?"দেখুন":"লুকান"};
$("#verifyKey").onclick=async()=>{
 const key=keyInput.value.trim(), provider=providerSelect.value;
 if(!key){keyStatus.textContent="আগে API Key লিখুন।";return;}
 $("#verifyKey").disabled=true;$("#verifyKey").textContent="যাচাই হচ্ছে…";keyStatus.textContent="API Key যাচাই করা হচ্ছে…";
 try{
   const r=await fetch((window.RS_AI_API_BASE||"")+"/api/verify-key",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({provider,apiKey:key})});
   const raw=await r.text();let data;try{data=raw?JSON.parse(raw):{};}catch{throw new Error("সার্ভার JSON উত্তর দেয়নি। Web Service Deploy হয়েছে কি না দেখুন।");}
   if(!r.ok||!data.valid)throw new Error(data.error||`যাচাই ব্যর্থ (HTTP ${r.status})`);
   sessionStorage.setItem("rs_provider",provider);sessionStorage.setItem("rs_api_key",key);
   keyStatus.textContent="✓ API Key যাচাই হয়েছে এবং এই ব্রাউজার সেশনে সেভ হয়েছে। এখন চ্যাট করে দেখুন।";
   $("#serverStatus").textContent="API সংযুক্ত";
 }catch(e){keyStatus.textContent="✕ "+e.message;}
 finally{$("#verifyKey").disabled=false;$("#verifyKey").textContent="Verify & Save";}
};

$("#openSetup").onclick=()=>$("#settingsBtn").click();
