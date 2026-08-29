# TimeBack AI — The 10-Minute Note System

Turns rough spoken or typed session notes into a structured clinical or coaching note.

Capture → Generate → Review. Notes are **never stored** on the server.

## Put it on Netlify (the usual way)

1. Create a GitHub repo and upload the `timeback-ai` folder as the repo root  
   (the folder that contains `netlify.toml` and `public/`).
2. In [Netlify](https://app.netlify.com): **Add new site → Import an existing project → GitHub**.
3. Pick that repo. Leave the build command **blank**.  
   Publish directory is already set in `netlify.toml` to `public`.
4. After the first deploy: **Site configuration → Environment variables** and add **one** of:
   - `XAI_API_KEY`
   - `OPENAI_API_KEY`
   - `ANTHROPIC_API_KEY`
5. **Deploys → Trigger deploy → Deploy site** so the function picks up the key.
6. Open the Netlify URL Netlify gives you (something like `https://something.netlify.app`).

Do not put the API key in any file in `public/`. Netlify keeps it on the function only.

## Run locally

```bash
cd timeback-ai
cp .env.example .env
# put XAI_API_KEY or OPENAI_API_KEY or ANTHROPIC_API_KEY in .env
python3 server.py
# or: npm install && npm start
```

Open http://localhost:8787

Without a key the UI still runs (demo structure only). Privacy scan still flags emails, phones, UK postcodes, DOB-like dates and likely names locally.

## Privacy

- Browser never receives the API key.
- `/api/generate` accepts `{ system_prompt, user_message, max_tokens }` and calls the model server-side.
- Request bodies are not written to disk or a database.
- Refreshing the page clears the draft.

## Copy

Uses `navigator.clipboard` when available, then `document.execCommand('copy')`, then a prompt fallback so copy still works in awkward embed contexts.
