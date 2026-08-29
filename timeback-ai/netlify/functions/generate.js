exports.handler = async (event) => {
  if (event.httpMethod === "OPTIONS") {
    return { statusCode: 204, headers: cors(), body: "" };
  }
  if (event.httpMethod !== "POST") {
    return json(405, { error: "Use POST" });
  }

  let payload = {};
  try {
    payload = JSON.parse(event.body || "{}");
  } catch {
    return json(400, { error: "invalid json" });
  }

  const system_prompt = String(payload.system_prompt || "");
  const user_message = String(payload.user_message || "");
  const max_tokens = Math.min(Number(payload.max_tokens) || 1200, 4000);

  if (!system_prompt || !user_message) {
    return json(400, { error: "system_prompt and user_message are required" });
  }

  const p = provider();
  if (!p) {
    return json(200, {
      mode: "demo",
      text: "",
      warning: "No API key set in Netlify environment variables."
    });
  }

  try {
    const text = await callModel(p, system_prompt, user_message, max_tokens);
    return json(200, { mode: p.name, text });
  } catch (err) {
    return json(502, { error: err.message || "Upstream AI request failed" });
  }
};

function provider() {
  if (process.env.XAI_API_KEY) {
    return {
      name: "xai",
      url: process.env.AI_BASE_URL || "https://api.x.ai/v1/chat/completions",
      key: process.env.XAI_API_KEY,
      model: process.env.AI_MODEL || "grok-3",
      kind: "openai"
    };
  }
  if (process.env.OPENAI_API_KEY) {
    return {
      name: "openai",
      url: process.env.AI_BASE_URL || "https://api.openai.com/v1/chat/completions",
      key: process.env.OPENAI_API_KEY,
      model: process.env.AI_MODEL || "gpt-4o-mini",
      kind: "openai"
    };
  }
  if (process.env.ANTHROPIC_API_KEY) {
    return {
      name: "anthropic",
      url: "https://api.anthropic.com/v1/messages",
      key: process.env.ANTHROPIC_API_KEY,
      model: process.env.AI_MODEL || "claude-sonnet-4-20250514",
      kind: "anthropic"
    };
  }
  return null;
}

async function callModel(p, system_prompt, user_message, max_tokens) {
  if (p.kind === "anthropic") {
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
    return (data.content || []).map((c) => c.text || "").join("\n");
  }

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
  return data.choices?.[0]?.message?.content || "";
}

function cors() {
  return {
    "access-control-allow-origin": "*",
    "access-control-allow-headers": "content-type",
    "access-control-allow-methods": "POST, OPTIONS"
  };
}

function json(statusCode, obj) {
  return {
    statusCode,
    headers: { "content-type": "application/json", ...cors() },
    body: JSON.stringify(obj)
  };
}
