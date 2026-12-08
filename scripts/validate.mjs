#!/usr/bin/env node
// Checks every template file the way the browser loads it.
// Usage: node scripts/validate.mjs        (exit code 1 on any error)
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const errors = [], warnings = [];
const err = m => errors.push(m), warn = m => warnings.push(m);

// 1. Load scripts in the order index.html lists them.
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const scripts = [...html.matchAll(/<script src="([^"?]+)/g)].map(m => m[1]);
const templateScripts = scripts.filter(s => s.startsWith("templates/"));
const onDisk = fs.readdirSync(path.join(root, "templates")).filter(f => f.endsWith(".js")).map(f => "templates/" + f);
onDisk.filter(f => !templateScripts.includes(f)).forEach(f => err(`${f} exists but is not loaded in index.html`));

const ctx = { window: {} };
ctx.window = ctx;
vm.createContext(ctx);
for (const s of templateScripts) {
  const file = path.join(root, s);
  if (!fs.existsSync(file)) { err(`index.html loads missing file ${s}`); continue; }
  try { vm.runInContext(fs.readFileSync(file, "utf8"), ctx, { filename: s }); }
  catch (e) { err(`${s}: ${e.message}`); }
}
if (!ctx.EDNV) { console.error("✘ templates/registry.js did not load"); process.exit(1); }

const { templates, CATEGORIES } = ctx.EDNV;
const cats = new Set(CATEGORIES.map(c => c.name));
const ids = new Set();
const NOTE = ["history", "exam", "mdm", "procedure", "disposition"];
const ALLOWED = new Set(["id", "category", "title", "keywords", "pearls", "extras", "insurance", ...NOTE]);

// Phrases that belong in pearls, not in note text that gets pasted into a record.
const BANNED = [/\bas documented\b/i, /\bif applicable\b/i, /\bas appropriate\b/i, /\bdo not document\b/i, /\bif supported by\b/i];

for (const t of templates) {
  const where = `${t.category} › ${t.title || t.id || "(untitled)"}`;
  if (!t.id || !/^[a-z0-9-]+$/.test(t.id)) err(`${where}: id must be kebab-case`);
  if (ids.has(t.id)) err(`${where}: duplicate id "${t.id}"`);
  ids.add(t.id);
  if (!cats.has(t.category)) err(`${where}: unknown category "${t.category}"`);
  if (!t.title) err(`${where}: missing title`);
  if (!t.keywords) err(`${where}: missing keywords`);
  Object.keys(t).filter(k => !ALLOWED.has(k)).forEach(k => err(`${where}: unknown field "${k}"`));
  if (!NOTE.some(k => t[k])) err(`${where}: no note sections`);
  if (t.pearls && !Array.isArray(t.pearls)) err(`${where}: pearls must be a list`);
  (t.extras || []).forEach((x, i) => { if (!x.label || !x.text) err(`${where}: extras[${i}] needs label and text`); });

  const texts = [...NOTE.map(k => [k, t[k]]), ["insurance", t.insurance], ...(t.extras || []).map(x => [x.label, x.text])]
    .filter(([, v]) => v);
  for (const [k, v] of texts) {
    if (typeof v !== "string") { err(`${where}: ${k} must be text`); continue; }
    if (/\$\{/.test(v)) err(`${where}: ${k} contains "\${" — template literal leak`);
    if (/_{4,}/.test(v)) warn(`${where}: ${k} uses a long blank; prefer "___"`);
    BANNED.forEach(re => { if (re.test(v)) err(`${where}: ${k} contains "${v.match(re)[0]}" — move guidance to pearls`); });
    if (/^\s/.test(v)) warn(`${where}: ${k} starts with whitespace (dedent issue?)`);
  }
}

// 2. Report
const byCat = CATEGORIES.map(c => `${c.name} ${templates.filter(t => t.category === c.name).length}`).join(" · ");
console.log(`${templates.length} templates — ${byCat}`);
warnings.forEach(w => console.log("! " + w));
errors.forEach(e => console.error("✘ " + e));
if (errors.length) { console.error(`\n${errors.length} error(s)`); process.exit(1); }
console.log("✔ all templates valid");
