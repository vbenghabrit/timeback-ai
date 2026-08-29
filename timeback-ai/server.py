#!/usr/bin/env python3
"""TimeBack AI proxy. API keys stay on the server. Notes are not stored."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import json
import os
import urllib.request
import urllib.error

ROOT = Path(__file__).resolve().parent
PUBLIC = ROOT / "public"
ENV = ROOT / ".env"


def load_env():
    if not ENV.exists():
        return
    for line in ENV.read_text().splitlines():
        line = line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        k, v = line.split("=", 1)
        k, v = k.strip(), v.strip().strip("'\"")
        if k and k not in os.environ:
            os.environ[k] = v


load_env()


def provider():
    if os.environ.get("XAI_API_KEY"):
        return {
            "name": "xai",
            "url": os.environ.get("AI_BASE_URL", "https://api.x.ai/v1/chat/completions"),
            "key": os.environ["XAI_API_KEY"],
            "model": os.environ.get("AI_MODEL", "grok-3"),
            "kind": "openai",
        }
    if os.environ.get("OPENAI_API_KEY"):
        return {
            "name": "openai",
            "url": os.environ.get("AI_BASE_URL", "https://api.openai.com/v1/chat/completions"),
            "key": os.environ["OPENAI_API_KEY"],
            "model": os.environ.get("AI_MODEL", "gpt-4o-mini"),
            "kind": "openai",
        }
    if os.environ.get("ANTHROPIC_API_KEY"):
        return {
            "name": "anthropic",
            "url": "https://api.anthropic.com/v1/messages",
            "key": os.environ["ANTHROPIC_API_KEY"],
            "model": os.environ.get("AI_MODEL", "claude-sonnet-4-20250514"),
            "kind": "anthropic",
        }
    return None


def call_ai(system_prompt, user_message, max_tokens):
    p = provider()
    if not p:
        return {"mode": "demo", "text": "", "warning": "No server API key configured."}
    if p["kind"] == "anthropic":
        body = {
            "model": p["model"],
            "max_tokens": max_tokens,
            "system": system_prompt,
            "messages": [{"role": "user", "content": user_message}],
        }
        headers = {
            "content-type": "application/json",
            "x-api-key": p["key"],
            "anthropic-version": "2023-06-01",
        }
    else:
        body = {
            "model": p["model"],
            "max_tokens": max_tokens,
            "temperature": 0.2,
            "messages": [
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": user_message},
            ],
        }
        headers = {
            "content-type": "application/json",
            "authorization": f"Bearer {p['key']}",
        }
    req = urllib.request.Request(p["url"], data=json.dumps(body).encode(), headers=headers, method="POST")
    with urllib.request.urlopen(req, timeout=90) as resp:
        data = json.loads(resp.read().decode())
    if p["kind"] == "anthropic":
        text = "\n".join(c.get("text", "") for c in data.get("content", []))
    else:
        text = data.get("choices", [{}])[0].get("message", {}).get("content", "")
    return {"mode": p["name"], "text": text}


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(PUBLIC), **kwargs)

    def log_message(self, fmt, *args):
        print("%s - %s" % (self.address_string(), fmt % args))

    def _json(self, code, payload):
        raw = json.dumps(payload).encode()
        self.send_response(code)
        self.send_header("content-type", "application/json")
        self.send_header("content-length", str(len(raw)))
        self.end_headers()
        self.wfile.write(raw)

    def do_GET(self):
        if self.path.startswith("/api/health"):
            p = provider()
            return self._json(200, {"ok": True, "ai": p["name"] if p else "demo"})
        return super().do_GET()

    def do_POST(self):
        if not self.path.startswith("/api/generate"):
            self.send_error(404)
            return
        length = int(self.headers.get("content-length") or 0)
        if length > 200_000:
            return self._json(413, {"error": "payload too large"})
        try:
            payload = json.loads(self.rfile.read(length) or b"{}")
        except json.JSONDecodeError:
            return self._json(400, {"error": "invalid json"})
        system_prompt = str(payload.get("system_prompt") or "")
        user_message = str(payload.get("user_message") or "")
        max_tokens = min(int(payload.get("max_tokens") or 1200), 4000)
        if not system_prompt or not user_message:
            return self._json(400, {"error": "system_prompt and user_message are required"})
        try:
            return self._json(200, call_ai(system_prompt, user_message, max_tokens))
        except urllib.error.HTTPError as e:
            detail = e.read().decode()[:240]
            return self._json(502, {"error": detail or str(e)})
        except Exception as e:
            return self._json(502, {"error": str(e)})


if __name__ == "__main__":
    port = int(os.environ.get("PORT") or 8787)
    httpd = ThreadingHTTPServer(("0.0.0.0", port), Handler)
    print(f"TimeBack AI on http://localhost:{port}")
    httpd.serve_forever()
