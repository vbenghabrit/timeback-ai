(() => {
  const templates = window.TIMEBACK_TEMPLATES;
  const categories = [...new Set(templates.map((t) => t.category))];

  const state = {
    step: 1,
    category: "all",
    query: "",
    template: templates[0],
    raw: "",
    note: "",
    flags: [],
    listening: false,
    recognition: null
  };

  const $ = (id) => document.getElementById(id);
  const toast = (msg) => {
    const el = $("toast");
    el.textContent = msg;
    el.style.display = "block";
    setTimeout(() => { el.style.display = "none"; }, 1800);
  };

  function parseNote(text) {
    const sections = [];
    const parts = text.split(/^##\s+/m).filter(Boolean);
    if (parts.length <= 1 && state.template) {
      return state.template.sections.map((h) => ({ heading: h, body: text.trim() || "Not discussed in this session" }));
    }
    parts.forEach((part) => {
      const nl = part.indexOf("\n");
      const heading = (nl === -1 ? part : part.slice(0, nl)).trim();
      const body = (nl === -1 ? "" : part.slice(nl + 1)).trim();
      sections.push({ heading, body: body || "Not discussed in this session" });
    });
    return sections;
  }

  function notePlain(sections = parseNote(state.note)) {
    return sections.map((s) => `${s.heading}\n${s.body}`).join("\n\n");
  }

  function escapeHtml(s) {
    return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  function highlight(text, flags) {
    if (!flags.length) return escapeHtml(text);
    const unique = [...new Set(flags.map((f) => f.text).filter(Boolean))].sort((a, b) => b.length - a.length);
    let out = escapeHtml(text);
    unique.forEach((needle) => {
      const safe = escapeHtml(needle);
      if (!safe) return;
      out = out.split(safe).join(`<mark class="flag">${safe}</mark>`);
    });
    return out;
  }

  function setStep(n) {
    state.step = n;
    $("view-capture").classList.toggle("hidden", n !== 1);
    $("view-generate").classList.toggle("hidden", n !== 2);
    $("view-review").classList.toggle("hidden", n !== 3);
    document.querySelectorAll(".step").forEach((el) => {
      const s = Number(el.dataset.step);
      el.classList.toggle("active", s === n);
      el.classList.toggle("done", s < n);
      if (s < n) el.querySelector(".dot").textContent = "✓";
      else el.querySelector(".dot").textContent = String(s).padStart(2, "0");
    });
    $("rule1").classList.toggle("fill", n >= 2);
    $("rule2").classList.toggle("fill", n >= 3);
  }

  function renderCats() {
    $("cats").innerHTML = [`<button class="cat ${state.category === "all" ? "on" : ""}" data-cat="all">All templates</button>`]
      .concat(categories.map((c) => `<button class="cat ${state.category === c ? "on" : ""}" data-cat="${escapeHtml(c)}">${escapeHtml(c)}</button>`))
      .join("");
    $("cats").querySelectorAll(".cat").forEach((btn) => {
      btn.onclick = () => { state.category = btn.dataset.cat; renderPicker(); };
    });
  }

  function renderPicker() {
    renderCats();
    const q = state.query.toLowerCase();
    const list = templates.filter((t) =>
      (state.category === "all" || t.category === state.category) &&
      (!q || t.name.toLowerCase().includes(q) || t.category.toLowerCase().includes(q) || t.sections.join(" ").toLowerCase().includes(q))
    );
    $("tpls").innerHTML = list.map((t) => `
      <button class="tpl ${state.template.id === t.id ? "on" : ""}" data-id="${t.id}">
        ${escapeHtml(t.name)}
        <small>${escapeHtml(t.sections.join(" · "))}</small>
      </button>`).join("") || `<p class="hint" style="padding:12px">No templates match that search.</p>`;
    $("tpls").querySelectorAll(".tpl").forEach((btn) => {
      btn.onclick = () => {
        state.template = templates.find((t) => t.id === btn.dataset.id);
        renderPicker();
      };
    });
  }

  function renderLetter() {
    const sections = parseNote(state.note);
    $("letterTitle").textContent = state.template.name;
    $("letterMeta").textContent = "Session note · not stored";
    $("letterBody").innerHTML = sections.map((s) =>
      `<div class="sec"><h3>${escapeHtml(s.heading)}</h3><p>${highlight(s.body, state.flags)}</p></div>`
    ).join("");
    if (state.flags.length) {
      $("flagBox").classList.remove("hidden");
      $("flagBox").innerHTML = `<b>${state.flags.length} possible identifier${state.flags.length === 1 ? "" : "s"}</b><ul>` +
        state.flags.map((f) => `<li>${escapeHtml(f.type)} — “${escapeHtml(f.text)}”</li>`).join("") + "</ul>";
      $("redactBtn").disabled = false;
    } else {
      $("flagBox").classList.add("hidden");
      $("redactBtn").disabled = true;
    }
  }

  async function callProxy({ system_prompt, user_message, max_tokens }) {
    const res = await fetch("/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ system_prompt, user_message, max_tokens })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`);
    return data;
  }

  function localGenerate() {
    const raw = state.raw.trim();
    const chunks = raw.split(/(?:[.?!]\s+|\n+)/).map((s) => s.trim()).filter(Boolean);
    return state.template.sections.map((heading, i) => {
      const body = chunks[i] || (i === 0 ? raw : "");
      return `## ${heading}\n\n${body || "Not discussed in this session"}`;
    }).join("\n\n");
  }

  function localPrivacyScan(text) {
    const flags = [];
    const add = (type, re) => {
      const copy = new RegExp(re.source, re.flags.includes("g") ? re.flags : re.flags + "g");
      let m;
      while ((m = copy.exec(text))) flags.push({ type, text: m[0] });
    };
    add("email", /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi);
    add("phone", /(?:\+44\s?|0)(?:7\d{3}|\d{4})\s?\d{3}\s?\d{3}\b/g);
    add("dob", /\b(?:\d{1,2}[\/\- ](?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*[\/\- ]\d{2,4}|\d{1,2}[\/\-]\d{1,2}[\/\-]\d{2,4})\b/gi);
    add("address", /\b\d{1,4}\s+[A-Z][a-z]+(?:\s+[A-Z][a-z]+)?\s+(?:Street|St|Road|Rd|Lane|Ln|Avenue|Ave|Close|Cl|Drive|Dr|Way|Court|Ct)\b/g);
    add("address", /\b[A-Z]{1,2}\d{1,2}[A-Z]?\s?\d[A-Z]{2}\b/g);
    const skip = new Set(["soap", "dap", "birp", "nhs", "cbt", "girp", "pirp", "pie"]);
    const nameRe = /\b([A-Z][a-z]{2,}(?:\s+[A-Z][a-z]{2,}){1,2})\b/g;
    let m;
    while ((m = nameRe.exec(text))) {
      if (!skip.has(m[1].toLowerCase())) flags.push({ type: "name", text: m[1] });
    }
    const seen = new Set();
    return flags.filter((f) => {
      const k = f.type + "|" + f.text;
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    });
  }

  const PLACEHOLDERS = {
    name: "the client",
    dob: "[date of birth removed]",
    address: "[address removed]",
    phone: "[phone number removed]",
    email: "[email removed]"
  };

  async function generateNote() {
    state.raw = $("capture").value;
    if (!state.raw.trim()) { $("capStatus").textContent = "Please capture something first."; $("capStatus").className = "status err"; return; }
    setStep(2);
    $("genStatus").textContent = "Structuring the note…";
    $("genStatus").className = "status";
    try {
      const data = await callProxy({
        system_prompt: window.buildSystemPrompt(state.template),
        user_message: `Template: ${state.template.name}\n\nRough session notes:\n${state.raw}`,
        max_tokens: 1400
      });
      state.note = (data.text || "").trim() || localGenerate();
      if (data.mode === "demo") $("genStatus").textContent = "Demo mode (no server API key). Local structure applied — add a key to the server for full AI.";
      else $("genStatus").textContent = "Note ready.";
    } catch (err) {
      state.note = localGenerate();
      $("genStatus").textContent = "AI proxy unavailable — used local structure. " + err.message;
      $("genStatus").className = "status err";
    }
    state.flags = [];
    renderLetter();
    setStep(3);
  }

  async function reviewPrivacy() {
    $("revStatus").textContent = "Reviewing for identifiers…";
    $("revStatus").className = "status";
    const plain = notePlain();
    let flags = localPrivacyScan(plain);
    try {
      const data = await callProxy({
        system_prompt: window.buildPrivacyPrompt(),
        user_message: plain,
        max_tokens: 700
      });
      const parsed = JSON.parse((data.text || "").replace(/^```json\s*|\s*```$/g, ""));
      if (Array.isArray(parsed.flags)) {
        const extra = parsed.flags.filter((f) => f && f.text && plain.includes(f.text));
        flags = [...flags, ...extra];
      }
    } catch (_) { /* keep local flags */ }
    const seen = new Set();
    state.flags = flags.filter((f) => {
      const k = f.type + "|" + f.text;
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    });
    renderLetter();
    $("revStatus").textContent = state.flags.length ? "Identifiers highlighted in the note." : "No obvious identifiers found.";
  }

  function redact() {
    let text = state.note;
    [...state.flags].sort((a, b) => b.text.length - a.text.length).forEach((f) => {
      text = text.split(f.text).join(PLACEHOLDERS[f.type] || "[removed]");
    });
    state.note = text;
    state.flags = [];
    renderLetter();
    toast("Identifiers replaced");
  }

  async function copyNote() {
    const text = notePlain();
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        toast("Copied to clipboard");
        return;
      }
    } catch (_) { /* fallback */ }
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    try {
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      if (ok) { toast("Copied to clipboard"); return; }
    } catch (_) {
      document.body.removeChild(ta);
    }
    window.prompt("Copy the note:", text);
  }

  function newNote() {
    state.raw = "";
    state.note = "";
    state.flags = [];
    $("capture").value = "";
    $("capStatus").textContent = "";
    $("revStatus").textContent = "";
    setStep(1);
  }

  function toggleListen() {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { toast("Speech recognition is not available in this browser"); return; }
    if (state.listening) {
      state.recognition && state.recognition.stop();
      return;
    }
    const rec = new SR();
    rec.lang = "en-GB";
    rec.continuous = true;
    rec.interimResults = true;
    let base = $("capture").value;
    rec.onresult = (e) => {
      let final = "", interim = "";
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const t = e.results[i][0].transcript;
        if (e.results[i].isFinal) final += t + " ";
        else interim += t;
      }
      if (final) { base = (base + " " + final).replace(/\s+/g, " ").trim(); $("capture").value = base; }
      else $("capture").value = (base + " " + interim).trim();
    };
    rec.onend = () => {
      state.listening = false;
      $("micBtn").classList.remove("recording");
      $("micBtn").textContent = "Speak";
    };
    rec.onerror = () => {
      state.listening = false;
      $("micBtn").classList.remove("recording");
    };
    rec.start();
    state.recognition = rec;
    state.listening = true;
    $("micBtn").classList.add("recording");
    $("micBtn").textContent = "Stop";
  }

  $("search").addEventListener("input", (e) => { state.query = e.target.value; renderPicker(); });
  $("generateBtn").onclick = generateNote;
  $("micBtn").onclick = toggleListen;
  $("copyBtn").onclick = copyNote;
  $("privacyBtn").onclick = reviewPrivacy;
  $("redactBtn").onclick = redact;
  $("newBtn").onclick = newNote;
  $("newBtn2").onclick = newNote;

  renderPicker();
  setStep(1);
})();
