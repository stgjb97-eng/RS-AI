require("dotenv").config();
const express=require("express");const path=require("path");
const app=express();app.use(express.json({limit:"1mb"}));app.use(express.static(path.join(__dirname,"../www")));
app.post("/api/chat",async(req,res)=>{
 try{
  if(!process.env.AI_API_KEY)return res.status(503).json({error:"AI_API_KEY is not configured"});
  const endpoint=process.env.AI_BASE_URL||"https://api.openai.com/v1/chat/completions";
  const model=process.env.AI_MODEL||"gpt-4o-mini";
  const r=await fetch(endpoint,{method:"POST",headers:{"Content-Type":"application/json","Authorization":"Bearer "+process.env.AI_API_KEY},body:JSON.stringify({model,messages:[{role:"system",content:"You are RS AI, a helpful, safe, multilingual assistant. Reply in the user's language."},...(req.body.messages||[])]})});
  const data=await r.json();if(!r.ok)return res.status(r.status).json({error:data.error?.message||"AI provider error"});
  res.json({reply:data.choices?.[0]?.message?.content||"No response"});
 }catch(e){res.status(500).json({error:"Server error"});}
});
const port=process.env.PORT||3000;app.listen(port,()=>console.log(`RS AI running on http://localhost:${port}`));
