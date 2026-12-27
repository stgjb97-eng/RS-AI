// RS AI API server — supports each user's own Gemini or OpenAI API key (BYOK).
// User keys are accepted per request and are never stored or logged by this server.
const http = require('http');
const https = require('https');
const PORT = process.env.PORT || 3000;
const RATE_LIMIT = 60;
const WINDOW = 60_000;
const requests = new Map();

function sendJSON(res, status, data) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-RS-Provider, X-RS-API-Key',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff'
  });
  res.end(JSON.stringify(data));
}
function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => {
      body += chunk;
      if (body.length > 1_000_000) {
        reject(new Error('Request body is too large.'));
        req.destroy();
      }
    });
    req.on('end', () => {
      try { resolve(JSON.parse(body || '{}')); }
      catch { reject(new Error('Invalid JSON request.')); }
    });
    req.on('error', reject);
  });
}
function rateLimit(req, res) {
  const ip = String(req.headers['x-forwarded-for'] || req.socket.remoteAddress || 'unknown').split(',')[0].trim();
  const now = Date.now();
  let item = requests.get(ip);
  if (!item || now - item.time >= WINDOW) item = { count: 0, time: now };
  item.count++;
  requests.set(ip, item);
  if (requests.size > 5000) {
    for (const [key, value] of requests) if (now - value.time >= WINDOW) requests.delete(key);
  }
  if (item.count > RATE_LIMIT) {
    sendJSON(res, 429, { success: false, error: 'অনেকগুলো অনুরোধ হয়েছে। এক মিনিট পরে আবার চেষ্টা করুন।' });
    return false;
  }
  return true;
}
function requestHTTPS(url, options, payload) {
  return new Promise((resolve, reject) => {
    const data = payload == null ? null : JSON.stringify(payload);
    const req = https.request(url, {
      method: options.method || 'POST',
      headers: {
        ...(options.headers || {}),
        ...(data ? { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(data) } : {})
      }
    }, response => {
      let raw = '';
      response.setEncoding('utf8');
      response.on('data', chunk => raw += chunk);
      response.on('end', () => {
        let parsed;
        try { parsed = JSON.parse(raw || '{}'); }
        catch { return reject(new Error('AI provider returned an invalid response.')); }
        if (response.statusCode < 200 || response.statusCode >= 300) {
          const msg = parsed.error?.message || parsed.error || `AI provider error (${response.statusCode}).`;
          return reject(new Error(String(msg)));
        }
        resolve(parsed);
      });
    });
    req.on('error', reject);
    req.setTimeout(60_000, () => req.destroy(new Error('AI request timeout.')));
    if (data) req.write(data);
    req.end();
  });
}
function normalizeMessages(body) {
  const source = Array.isArray(body.messages) ? body.messages :
    [...(Array.isArray(body.history) ? body.history : []), ...(body.message ? [{ role: 'user', content: body.message }] : [])];
  const messages = source
    .filter(m => m && ['user', 'assistant', 'system'].includes(m.role) && typeof m.content === 'string')
    .slice(-20)
    .map(m => ({ role: m.role, content: m.content.slice(0, 30_000) }));
  if (typeof body.system === 'string' && body.system.trim()) {
    messages.unshift({ role: 'system', content: body.system.slice(0, 10_000) });
  }
  return messages;
}
async function askOpenAI(apiKey, messages) {
  const result = await requestHTTPS('https://api.openai.com/v1/chat/completions', {
    headers: { Authorization: `Bearer ${apiKey}` }
  }, { model: 'gpt-4o-mini', messages, temperature: 0.7 });
  const reply = result.choices?.[0]?.message?.content;
  if (!reply) throw new Error('OpenAI থেকে খালি উত্তর এসেছে।');
  return reply;
}
async function askGemini(apiKey, messages) {
  const system = messages.filter(m => m.role === 'system').map(m => m.content).join('\n');
  const contents = messages.filter(m => m.role !== 'system').map(m => ({
    role: m.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: m.content }]
  }));
  if (!contents.length) throw new Error('Message is required.');
  const payload = { contents, generationConfig: { temperature: 0.7 } };
  if (system) payload.systemInstruction = { parts: [{ text: system }] };
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`;
  const result = await requestHTTPS(url, {}, payload);
  const reply = result.candidates?.[0]?.content?.parts?.map(p => p.text || '').join('').trim();
  if (!reply) throw new Error(result.promptFeedback?.blockReason || 'Gemini থেকে খালি উত্তর এসেছে।');
  return reply;
}
async function verifyKey(provider, apiKey) {
  if (provider === 'gemini') {
    const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(apiKey)}`;
    await requestHTTPS(url, { method: 'GET' }, null);
    return true;
  }
  if (provider === 'openai') {
    await requestHTTPS('https://api.openai.com/v1/models', { method: 'GET', headers: { Authorization: `Bearer ${apiKey}` } }, null);
    return true;
  }
  throw new Error('Unsupported AI provider.');
}
const server = http.createServer(async (req, res) => {
  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-RS-Provider, X-RS-API-Key'
    });
    return res.end();
  }
  if (req.method === 'GET' && (req.url === '/' || req.url === '/api/health')) {
    return sendJSON(res, 200, { success: true, name: 'RS AI', status: 'online', version: '2.0.0' });
  }
  if (req.method === 'POST' && (req.url === '/api/verify-key' || req.url === '/api/chat')) {
    if (!rateLimit(req, res)) return;
    try {
      const body = await readBody(req);
      const provider = String(req.headers['x-rs-provider'] || body.provider || 'gemini').toLowerCase();
      const apiKey = String(req.headers['x-rs-api-key'] || body.apiKey || '').trim();
      if (!apiKey) return sendJSON(res, 400, { success: false, valid: false, error: 'নিজের API Key দিন।' });
      if (!['gemini', 'openai'].includes(provider)) return sendJSON(res, 400, { success: false, error: 'Provider Gemini অথবা OpenAI হতে হবে।' });
      if (req.url === '/api/verify-key') {
        await verifyKey(provider, apiKey);
        return sendJSON(res, 200, { success: true, valid: true, message: 'API Key valid.' });
      }
      const messages = normalizeMessages(body);
      if (!messages.some(m => m.role === 'user')) return sendJSON(res, 400, { success: false, error: 'Message is required.' });
      const reply = provider === 'gemini' ? await askGemini(apiKey, messages) : await askOpenAI(apiKey, messages);
      return sendJSON(res, 200, { success: true, reply, message: reply });
    } catch (error) {
      // Never log request headers or API keys.
      console.error('RS AI request failed:', error.message);
      return sendJSON(res, 502, { success: false, valid: false, error: error.message || 'AI request failed.' });
    }
  }
  return sendJSON(res, 404, { success: false, error: 'Route not found.' });
});
server.listen(PORT, '0.0.0.0', () => console.log(`RS AI server running on port ${PORT}`));
server.on('error', error => console.error('Server error:', error.message));
process.on('unhandledRejection', error => console.error('Unhandled error:', error?.message || error));
