require("dotenv").config();
const express=require("express");
const path=require("path");
const app=express();
app.use(express.json({limit:"1mb"}));
app.use(express.static(path.join(__dirname,"../www")));

async function callProvider(provider,key,messages){
  if(provider==="gemini"){
    const contents=(messages||[]).filter(m=>m.role==="user"||m.role==="assistant").map(m=>({
      role:m.role==="assistant"?"model":"user",
      parts:[{text:String(m.content||"")}]
    }));
    const url="https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key="+encodeURIComponent(key);
    const r=await fetch(url,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({systemInstruction:{parts:[{text:"You are RS AI, a helpful, safe, multilingual assistant. Reply in the user's language."}]},contents,generationConfig:{temperature:0.7}})});
    const data=await r.json();
    if(!r.ok)throw new Error(data.error?.message||"Gemini API error");
    return data.candidates?.[0]?.content?.parts?.map(p=>p.text||"").join("")||"উত্তর পাওয়া যায়নি।";
  }
  const endpoint=process.env.OPENAI_BASE_URL||"https://api.openai.com/v1/chat/completions";
  const r=await fetch(endpoint,{method:"POST",headers:{"Content-Type":"application/json","Authorization":"Bearer "+key},body:JSON.stringify({model:process.env.OPENAI_MODEL||"gpt-4o-mini",messages:[{role:"system",content:"You are RS AI, a helpful, safe, multilingual assistant. Reply in the user's language."},...(messages||[])]})});
  const data=await r.json();
  if(!r.ok)throw new Error(data.error?.message||"OpenAI API error");
  return data.choices?.[0]?.message?.content||"উত্তর পাওয়া যায়নি।";
}

app.post("/api/verify-key",async(req,res)=>{
 try{
  const {provider,apiKey}=req.body||{};
  if(!apiKey||!["gemini","openai"].includes(provider))return res.status(400).json({valid:false,error:"Provider ও API Key দিন।"});
  await callProvider(provider,apiKey,[{role:"user",content:"Reply with only: OK"}]);
  res.json({valid:true});
 }catch(e){res.status(400).json({valid:false,error:e.message||"API Key যাচাই করা যায়নি।"});}
});

app.post("/api/chat",async(req,res)=>{
 try{
  const provider=req.get("X-RS-Provider")||"gemini";
  const apiKey=req.get("X-RS-API-Key")||process.env.AI_API_KEY||"";
  if(!apiKey)return res.status(503).json({error:"Settings থেকে Gemini বা OpenAI API Key যোগ করুন।"});
  const reply=await callProvider(provider,apiKey,req.body.messages||[]);
  res.json({reply});
 }catch(e){res.status(502).json({error:e.message||"AI provider error"});}
});
const port=process.env.PORT||3000;
app.listen(port,()=>console.log(`RS AI running on port ${port}`));
