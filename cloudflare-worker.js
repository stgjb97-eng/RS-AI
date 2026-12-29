// RS AI: ফ্রি ছবি বানানোর Cloudflare Worker। Binding লাগবে: Workers AI, নাম AI
const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};
const reply = (data, status = 200) => Response.json(data, { status, headers: CORS });

export default {
  async fetch(request, env) {
    if (request.method === 'OPTIONS') return new Response(null, { headers: CORS });
    if (request.method !== 'POST') return reply({ error: 'RS AI image worker চালু আছে' });
    try {
      const out = await env.AI.run('@cf/black-forest-labs/flux-2-klein-4b', {
        multipart: { body: request.body, contentType: request.headers.get('content-type') },
      });
      return reply({ image: out.image });
    } catch (e) {
      return reply({ error: String(e.message || e) }, 500);
    }
  },
};
