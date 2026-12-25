require("dotenv").config();
const express = require("express");
const path = require("path");
const app = express();
app.disable("x-powered-by");
app.use(express.json({ limit: "1mb" }));
app.use(express.static(path.join(__dirname, "../www")));

async function readProviderJson(response) {
  const raw = await response.text();
  let data;
  try { data = raw ? JSON.parse(raw) : {}; }
  catch { throw new Error(`AI provider returned a non-JSON response (HTTP ${response.status}).`); }
  if (!response.ok) throw new Error(data.error?.message || data.message || `AI provider error (HTTP ${response.status})`);
  return data;
}

async function callProvider(provider, key, messages) {
  if (provider === "gemini") {
    const contents = (messages || []).filter(m => m.role === "user" || m.role === "assistant").map(m => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: String(m.content || "") }]
    }));
    if (!contents.length) throw new Error("Please send a message first.");
    const url = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=" + encodeURIComponent(key);
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: "You are RS AI, a helpful, safe, multilingual assistant. Reply in the user's language." }] },
        contents,
        generationConfig: { temperature: 0.7 }
      })
    });
    const data = await readProviderJson(response);
    return data.candidates?.[0]?.content?.parts?.map(p => p.text || "").join("") || "উত্তর পাওয়া যায়নি।";
  }
  if (provider !== "openai") throw new Error("Unsupported AI provider.");
  const endpoint = process.env.OPENAI_BASE_URL || "https://api.openai.com/v1/chat/completions";
  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json", "Authorization": "Bearer " + key },
    body: JSON.stringify({
      model: process.env.OPENAI_MODEL || "gpt-4o-mini",
      messages: [
        { role: "system", content: "You are RS AI, a helpful, safe, multilingual assistant. Reply in the user's language." },
        ...(messages || []).map(m => ({ role: m.role, content: String(m.content || "") }))
      ]
    })
  });
  const data = await readProviderJson(response);
  return data.choices?.[0]?.message?.content || "উত্তর পাওয়া যায়নি।";
}

app.get("/health", (_req, res) => res.json({ ok: true, service: "RS AI" }));

app.post("/api/verify-key", async (req, res) => {
  try {
    const { provider, apiKey } = req.body || {};
    if (!apiKey || !["gemini", "openai"].includes(provider)) {
      return res.status(400).json({ valid: false, error: "Provider ও API Key দিন।" });
    }
    await callProvider(provider, apiKey, [{ role: "user", content: "Reply with only: OK" }]);
    return res.json({ valid: true });
  } catch (error) {
    return res.status(400).json({ valid: false, error: error.message || "API Key যাচাই করা যায়নি।" });
  }
});

app.post("/api/chat", async (req, res) => {
  try {
    const provider = req.get("X-RS-Provider") || process.env.AI_PROVIDER || "gemini";
    const apiKey = req.get("X-RS-API-Key") || process.env.AI_API_KEY || "";
    if (!apiKey) return res.status(503).json({ error: "Settings থেকে Gemini বা OpenAI API Key যোগ করুন।" });
    const reply = await callProvider(provider, apiKey, req.body?.messages || []);
    return res.json({ reply });
  } catch (error) {
    return res.status(502).json({ error: error.message || "AI provider error" });
  }
});

app.use("/api", (_req, res) => res.status(404).json({ error: "API route পাওয়া যায়নি।" }));
app.get("*", (_req, res) => res.sendFile(path.join(__dirname, "../www/index.html")));

const port = process.env.PORT || 3000;
app.listen(port, "0.0.0.0", () => console.log(`RS AI running on port ${port}`));
