/*
 * ED Note Vault — template registry.
 * Loaded first. Every file in templates/ calls EDNV.add(category, [...]).
 * Field reference and writing rules: README.md → "Writing templates".
 */
(function () {
  "use strict";

  // Order here is the order shown in the app.
  const CATEGORIES = [
    { name: "General",            color: "#475569" },
    { name: "ENT",                color: "#0891b2" },
    { name: "Cardiovascular",     color: "#dc2626" },
    { name: "GI",                 color: "#ea580c" },
    { name: "Genitourinary",      color: "#9333ea" },
    { name: "OB/GYN",             color: "#db2777" },
    { name: "Neuro",              color: "#2563eb" },
    { name: "MSK",                color: "#be185d" },
    { name: "Trauma & Wounds",    color: "#a16207" },
    { name: "Allergy",            color: "#7c3aed" },
    { name: "Handover",           color: "#0f766e" },
    { name: "Medicolegal",        color: "#1e3a5f" }
  ];

  // Strips the common leading indentation so templates can be written
  // indented inside the source files, and trims blank first/last lines.
  function dedent(text) {
    const lines = String(text).replace(/^\n/, "").replace(/\s+$/, "").split("\n");
    const indents = lines.filter(l => l.trim()).map(l => l.match(/^ */)[0].length);
    const min = indents.length ? Math.min(...indents) : 0;
    return lines.map(l => l.slice(min)).join("\n");
  }

  const TEXT_FIELDS = ["history", "exam", "mdm", "procedure", "disposition", "insurance"];
  const templates = [];

  function add(category, list) {
    list.forEach(t => {
      const tpl = Object.assign({ category }, t);
      TEXT_FIELDS.forEach(f => { if (tpl[f]) tpl[f] = dedent(tpl[f]); });
      if (tpl.extras) tpl.extras = tpl.extras.map(x => ({ label: x.label, text: dedent(x.text) }));
      if (tpl.pearls) tpl.pearls = tpl.pearls.map(p => p.trim());
      templates.push(tpl);
    });
  }

  window.EDNV = { CATEGORIES, TEXT_FIELDS, templates, add, dedent };
})();
