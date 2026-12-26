// ===================================
// RSAI AI SERVER
// Node.js + Render
// ===================================

const http = require("http");
const https = require("https");

const PORT = process.env.PORT || 3000;

const API_KEY =
  process.env.AI_API_KEY ||
  process.env.OPENAI_API_KEY;

const API_URL =
  process.env.AI_BASE_URL ||
  "https://api.openai.com/v1/chat/completions";

const MODEL =
  process.env.AI_MODEL || "gpt-4o-mini";

let requests = {};

const RATE_LIMIT = 30;
const WINDOW = 60000;

// ===================================
// JSON RESPONSE
// ===================================

function sendJSON(res, status, data) {
  res.writeHead(status, {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    "X-Content-Type-Options": "nosniff"
  });

  res.end(JSON.stringify(data));
}

// ===================================
// RATE LIMIT
// ===================================

function rateLimit(req, res) {
  const ip =
    req.headers["x-forwarded-for"] ||
    req.socket.remoteAddress;

  const now = Date.now();

  if (!requests[ip]) {
    requests[ip] = {
      count: 0,
      time: now
    };
  }

  if (now - requests[ip].time > WINDOW) {
    requests[ip] = {
      count: 0,
      time: now
    };
  }

  requests[ip].count++;

  if (requests[ip].count > RATE_LIMIT) {
    sendJSON(res, 429, {
      success: false,
      error: "Too many requests. Try again later."
    });

    return false;
  }

  return true;
}

// ===================================
// AI REQUEST
// ===================================

function askAI(message, history, system) {
  return new Promise((resolve, reject) => {

    if (!API_KEY) {
      return reject(
        new Error("AI_API_KEY is missing.")
      );
    }

    const url = new URL(API_URL);

    const payload = JSON.stringify({
      model: MODEL,
      messages: [
        { role: "system", content: String(system || "You are RS AI. Reply in the user's language.") },
        ...(Array.isArray(history) ? history : [])
          .filter(m => m && (m.role === "user" || m.role === "assistant"))
          .slice(-10)
          .map(m => ({ role: m.role, content: String(m.content || "") })),
        { role: "user", content: message }
      ],
      temperature: 0.7
    });

    const options = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${API_KEY}`,
        "Content-Length": Buffer.byteLength(payload)
      }
    };

    const request = https.request(
      url,
      options,
      response => {

        let data = "";

        response.on("data", chunk => {
          data += chunk;
        });

        response.on("end", () => {

          try {
            const result = JSON.parse(data);

            if (
              response.statusCode < 200 ||
              response.statusCode >= 300
            ) {
              return reject(
                new Error(
                  result.error?.message ||
                  "AI API request failed."
                )
              );
            }

            const reply =
              result.choices?.[0]?.message?.content;

            if (!reply) {
              return reject(
                new Error("Empty AI response.")
              );
            }

            resolve(reply);

          } catch (error) {
            reject(error);
          }

        });
      }
    );

    request.on("error", reject);

    request.setTimeout(60000, () => {
      request.destroy(
        new Error("AI request timeout.")
      );
    });

    request.write(payload);
    request.end();

  });
}

// ===================================
// SERVER
// ===================================

const server = http.createServer(
  async (req, res) => {

    if (req.method === "OPTIONS") {
      res.writeHead(204, {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type, Authorization"
      });

      return res.end();
    }

    // HEALTH CHECK
    if (
      req.method === "GET" &&
      (req.url === "/" || req.url === "/api/health")
    ) {
      return sendJSON(res, 200, {
        success: true,
        name: "RSAI",
        status: "online",
        version: "1.0.0"
      });
    }

    // AI CHAT
    if (
      req.method === "POST" &&
      req.url === "/api/chat"
    ) {

      if (!rateLimit(req, res)) {
        return;
      }

      let body = "";

      req.on("data", chunk => {
        body += chunk.toString();

        if (body.length > 1000000) {
          req.destroy();
        }
      });

      req.on("end", async () => {

        try {

          const parsed = JSON.parse(body);

          const message =
            typeof parsed.message === "string"
              ? parsed.message.trim()
              : "";

          if (!message) {
            return sendJSON(res, 400, {
              success: false,
              error: "Message is required."
            });
          }

          const reply = await askAI(message, parsed.history, parsed.system);

          return sendJSON(res, 200, {
            success: true,
            reply: reply,
            message: reply
          });

        } catch (error) {

          console.error("RSAI ERROR:", error.message);

          return sendJSON(res, 500, {
            success: false,
            error: error.message
          });

        }

      });

      return;
    }

    // UNKNOWN ROUTE
    return sendJSON(res, 404, {
      success: false,
      error: "Route not found."
    });

  }
);

// ===================================
// START SERVER
// ===================================

server.listen(PORT, "0.0.0.0", () => {
  console.log(
    `RSAI SERVER RUNNING ON PORT ${PORT}`
  );
});

// ===================================
// ERROR HANDLING
// ===================================

server.on("error", error => {
  console.error("SERVER ERROR:", error);
});

process.on("unhandledRejection", error => {
  console.error("UNHANDLED ERROR:", error);
});
