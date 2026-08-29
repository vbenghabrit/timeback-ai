/**
 * TimeBack AI — server-side AI proxy.
 * API keys stay here. The browser only posts prompts.
 * Session note content is not written to disk or a database.
 */
const path = require("path");
const fs = require("fs");
const express = require("express");

const ROOT = __dirname;
const ENV_FILE = path.join(ROOT, ".env");
if (fs.existsSync(ENV_FILE)) {
  fs.readFileSync(ENV_FILE, "utf8").split(/\r?\n/).forEach((line) => {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)$/);
    if (!m || process.env[m[1]]) return;
    process.env[m[1]] = m[2].replace(/^['"]|['"]$/g, "");
  });
}

const app = express();
app.disable("x-powered-by");
app.use(express.json({ limit: "200kb" }));
app.use(express.static(path.join(ROOT, "public")));

function provider() {
  if (process.env.XAI_API_KEY) {
    return {
      name: "xai",
      url: process.env.AI_BASE_URL || "https://api.x.ai/v1/chat/completions",
      key: process.env.XAI_API_KEY,
      model: process.env.AI_MODEL || "grok-3"
    };
  }
  if (process.env.OPENAI_API_KEY) {
    return {
      name: "openai",
      url: process.env.AI_BASE_URL || "https://api.openai.com/v1/chat/completions",
      key: process.env.OPENAI_API_KEY,
      model: process.env.AI_MODEL || "gpt-4o-mini"
    };
  }
  if (process.env.ANTHROPIC_API_KEY) {
    return {
      name: "anthropic",
      url: "https://api.anthropic.com/v1/messages",
      key: process.env.ANTHROPIC_API_KEY,
      model: process.env.AI_MODEL || "claude-sonnet-4-20250514"
    };
  }
  return null;
}

app.get("/api/health", (_req, res) => {
  const p = provider();
  res.json({ ok: true, ai: p ? p.name : "demo" });
});

app.post("/api/generate", async (req, res) => {
  const system_prompt = String(req.body?.system_prompt || "");
  const user_message = String(req.body?.user_message || "");
  const max_tokens = Math.min(Number(req.body?.max_tokens) || 1200, 4000);

  if (!system_prompt || !user_message) {
    return res.status(400).json({ error: "system_prompt and user_message are required" });
  }

  const p = provider();
  if (!p) {
    return res.json({
      mode: "demo",
      text: "",
      warning: "No server API key configured. Frontend will use local structure only."
    });
  }

  try {
    let text = "";
    if (p.name === "anthropic") {
      const r = await fetch(p.url, {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "x-api-key": p.key,
          "anthropic-version": "2023-06-01"
        },
        body: JSON.stringify({
          model: p.model,
          max_tokens,
          system: system_prompt,
          messages: [{ role: "user", content: user_message }]
        })
      });
      const data = await r.json();
      if (!r.ok) throw new Error(data.error?.message || JSON.stringify(data).slice(0, 240));
      text = (data.content || []).map((c) => c.text || "").join("\n");
    } else {
      const r = await fetch(p.url, {
        method: "POST",
        headers: {
          "content-type": "application/json",
          authorization: `Bearer ${p.key}`
        },
        body: JSON.stringify({
          model: p.model,
          max_tokens,
          temperature: 0.2,
          messages: [
            { role: "system", content: system_prompt },
            { role: "user", content: user_message }
          ]
        })
      });
      const data = await r.json();
      if (!r.ok) throw new Error(data.error?.message || JSON.stringify(data).slice(0, 240));
      text = data.choices?.[0]?.message?.content || "";
    }
    res.json({ mode: p.name, text });
  } catch (err) {
    res.status(502).json({ error: err.message || "Upstream AI request failed" });
  }
});

const port = Number(process.env.PORT) || 8787;
app.listen(port, () => {
  console.log(`TimeBack AI on http://localhost:${port}`);
});
