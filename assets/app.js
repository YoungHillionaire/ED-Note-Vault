/* ED Note Vault — UI. Templates come from templates/*.js via window.EDNV. */
(function () {
  "use strict";

  const { CATEGORIES, templates } = window.EDNV;
  const $ = id => document.getElementById(id);
  const results = $("results"), search = $("search"), categoryGrid = $("categoryGrid");
  const summary = $("summary"), doctorName = $("doctorName");

  const NOTE_SECTIONS = [
    ["history", "History"],
    ["exam", "Examination"],
    ["mdm", "Assessment / MDM"],
    ["procedure", "Procedure"],
    ["disposition", "Reassessment / Disposition"]
  ];
  const COLOR = Object.fromEntries(CATEGORIES.map(c => [c.name, c.color]));
  const DOCTOR_TOKEN = /\{\{doctor\}\}/g;

  let activeCategory = "All";

  // ── Storage (may be unavailable in private mode) ─────────────────────
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* ignore */ } }
  };

  // ── Helpers ──────────────────────────────────────────────────────────
  const escapeHtml = s => String(s ?? "").replace(/[&<>"']/g,
    m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[m]));

  const fill = text => String(text || "").replace(DOCTOR_TOKEN, doctorName.value.trim() || "Dr. ______");

  function fullNote(t) {
    return NOTE_SECTIONS.filter(([k]) => t[k]).map(([k]) => fill(t[k])).join("\n\n");
  }

  async function copyText(text, button) {
    const label = button.textContent;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const area = Object.assign(document.createElement("textarea"), { value: text });
        area.style.cssText = "position:fixed;opacity:0";
        document.body.appendChild(area);
        area.select();
        document.execCommand("copy");
        area.remove();
      }
      button.textContent = "Copied ✓";
      button.classList.add("ok");
    } catch (e) {
      button.textContent = "Copy failed";
    }
    setTimeout(() => { button.textContent = label; button.classList.remove("ok"); }, 1200);
  }

  // ── Filtering ────────────────────────────────────────────────────────
  function haystack(t) {
    if (!t._hay) {
      t._hay = [t.category, t.title, t.keywords, t.history, t.exam, t.mdm, t.procedure,
        t.disposition, t.insurance, ...(t.extras || []).map(x => x.label + " " + x.text)]
        .join(" ").toLowerCase();
    }
    return t._hay;
  }

  function matches(t, q) {
    if (activeCategory !== "All" && t.category !== activeCategory) return false;
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    return words.every(w => haystack(t).includes(w));
  }

  // ── Rendering ────────────────────────────────────────────────────────
  function renderCategories() {
    categoryGrid.innerHTML = "";
    const all = [{ name: "All", color: "#64748b" }, ...CATEGORIES];
    all.forEach(c => {
      const n = c.name === "All" ? templates.length : templates.filter(t => t.category === c.name).length;
      if (!n) return;
      const btn = document.createElement("button");
      btn.className = "cat" + (c.name === activeCategory ? " active" : "");
      btn.style.background = c.color;
      btn.innerHTML = `${escapeHtml(c.name)}<span>${n} template${n === 1 ? "" : "s"}</span>`;
      btn.onclick = () => { activeCategory = c.name; renderCategories(); render(); };
      categoryGrid.appendChild(btn);
    });
  }

  function block(label, text, opts = {}) {
    const el = document.createElement("div");
    el.className = "block" + (opts.cls ? " " + opts.cls : "");
    el.innerHTML = `<div class="block-head"><h3>${escapeHtml(label)}</h3>` +
      (opts.copy === false ? "" : `<button>${opts.button || "Copy"}</button>`) +
      `</div><pre>${escapeHtml(text)}</pre>`;
    const btn = el.querySelector("button");
    if (btn) btn.onclick = () => copyText(opts.copyText ? opts.copyText() : text, btn);
    return el;
  }

  function renderCard(t) {
    const card = document.createElement("article");
    card.className = "card collapsed";
    card.id = t.id;
    card.innerHTML = `
      <button class="card-title" style="background:${COLOR[t.category] || "#64748b"}" aria-expanded="false">
        <h2>${escapeHtml(t.title)}</h2>
        <span class="title-meta"><span class="badge">${escapeHtml(t.category)}</span><span class="chevron">▾</span></span>
      </button>
      <div class="card-body"></div>`;
    const head = card.querySelector(".card-title"), body = card.querySelector(".card-body");

    let built = false;
    head.onclick = () => {
      if (!built) { build(t, body); built = true; }
      const open = card.classList.toggle("collapsed") === false;
      head.setAttribute("aria-expanded", String(open));
      if (open) history.replaceState(null, "", "#" + t.id);
    };
    return card;
  }

  function build(t, body) {
    if (t.pearls && t.pearls.length) {
      const el = document.createElement("div");
      el.className = "block pearls";
      el.innerHTML = `<div class="block-head"><h3>Consultant pearls — not copied into the note</h3></div>` +
        `<ul>${t.pearls.map(p => `<li>${escapeHtml(p)}</li>`).join("")}</ul>`;
      body.appendChild(el);
    }
    body.appendChild(block("Full note", fullNote(t), { cls: "full", button: "Copy full note", copyText: () => fullNote(t) }));
    NOTE_SECTIONS.forEach(([k, label]) => {
      if (t[k]) body.appendChild(block(label, fill(t[k]), { copyText: () => fill(t[k]) }));
    });
    (t.extras || []).forEach(x => body.appendChild(block(x.label, fill(x.text), { cls: "extra", copyText: () => fill(x.text) })));
    if (t.insurance) body.appendChild(block("Imaging / insurance justification", t.insurance, { cls: "insurance" }));
  }

  function render() {
    const q = search.value.trim();
    const list = templates.filter(t => matches(t, q));
    summary.textContent = `${list.length} template${list.length === 1 ? "" : "s"}` +
      (activeCategory !== "All" ? ` in ${activeCategory}` : "") + (q ? ` matching “${q}”` : "");
    results.innerHTML = "";
    if (!list.length) { results.innerHTML = `<div class="no-results">No templates found.</div>`; return; }
    const frag = document.createDocumentFragment();
    list.forEach(t => frag.appendChild(renderCard(t)));
    results.appendChild(frag);
  }

  // ── Export (offline backup) ──────────────────────────────────────────
  function exportMarkdown() {
    const out = [`# ED Note Vault — all templates\n\nExported ${new Date().toISOString().slice(0, 10)}. ${templates.length} templates.\n`];
    CATEGORIES.forEach(c => {
      const list = templates.filter(t => t.category === c.name);
      if (!list.length) return;
      out.push(`\n## ${c.name}\n`);
      list.forEach(t => {
        out.push(`\n### ${t.title}\n`);
        if (t.pearls) out.push("**Pearls**\n\n" + t.pearls.map(p => `- ${p}`).join("\n") + "\n");
        NOTE_SECTIONS.forEach(([k, label]) => { if (t[k]) out.push(`**${label}**\n\n\`\`\`text\n${fill(t[k])}\n\`\`\`\n`); });
        (t.extras || []).forEach(x => out.push(`**${x.label}**\n\n\`\`\`text\n${fill(x.text)}\n\`\`\`\n`));
        if (t.insurance) out.push(`**Imaging / insurance justification**\n\n\`\`\`text\n${t.insurance}\n\`\`\`\n`);
      });
    });
    const blob = new Blob([out.join("\n")], { type: "text/markdown" });
    const a = Object.assign(document.createElement("a"), {
      href: URL.createObjectURL(blob), download: `ed-note-vault-${new Date().toISOString().slice(0, 10)}.md`
    });
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  // ── Wiring ───────────────────────────────────────────────────────────
  $("clearSearch").onclick = () => { search.value = ""; render(); search.focus(); };
  search.addEventListener("input", render);

  const theme = $("themeToggle");
  function applyTheme(dark) {
    document.body.classList.toggle("dark", dark);
    theme.textContent = dark ? "🌙" : "☀️";
  }
  theme.onclick = () => {
    const dark = !document.body.classList.contains("dark");
    applyTheme(dark); store.set("theme", dark ? "dark" : "light");
  };
  applyTheme(store.get("theme") === "dark");

  $("settingsToggle").onclick = () => { $("settings").hidden = !$("settings").hidden; };
  doctorName.value = store.get("doctorName") || "";
  doctorName.addEventListener("input", () => store.set("doctorName", doctorName.value.trim()));
  $("exportAll").onclick = exportMarkdown;

  renderCategories();
  render();

  // Open a template linked as #id
  const target = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if (target) { target.querySelector(".card-title").click(); target.scrollIntoView(); }
})();
