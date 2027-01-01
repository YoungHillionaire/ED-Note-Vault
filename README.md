# ED Note Vault

A fast, searchable library of emergency department documentation templates — history, examination, assessment/MDM, procedure notes, disposition, imaging/insurance justifications and medicolegal wording — with short consultant-level clinical pearls for each condition.

It is a static web page: no server, no accounts, no data leaves the browser.

## Using it

- **Search** by condition, symptom or phrase (`chest pain`, `LAMA`, `CT justification`). All words must match.
- **Filter** by specialty with the category tiles.
- **Open a card** to see the pearls, then copy the full note or any single section.
- **Optional blocks** (LAMA, referral, counselling, order codes) and **imaging/insurance justifications** have their own copy buttons and are not part of the full note.
- **Consultant pearls** are reminders for the clinician and are never copied.
- **⚙️ Settings**: your name (fills handover notes) and **Export all templates** — downloads every template as one Markdown file for offline backup.
- **Link to a template**: opening a card updates the address (e.g. `…/#chest-pain`); share or bookmark it.

### Conventions in the note text

| Pattern | Meaning |
|---|---|
| `___` | Fill in |
| `a / b / c` | Choose one, delete the rest |
| Normal findings | Templates default to a normal examination — change what you did not find or did not examine |
| Exam order | General → Vitals → HEENT → Neck → Chest → CVS → Abdomen → CNS → Extremities → Skin, with the presenting system in detail. Local and procedure templates (wounds, foreign bodies, fissure, limb injury) stay focused; trauma and anaphylaxis use ABCDE |

## Templates

39 templates across 12 categories:

| Category | Templates |
|---|---|
| ENT | URTI · Ear foreign body removal |
| Cardiovascular | Chest pain · Suspected DVT · Syncope |
| GI | Gastroenteritis · Abdominal pain · Epigastric pain · Acute pancreatitis · Anal fissure |
| Hematology | Sickle cell vaso-occlusive crisis (VOC) |
| Genitourinary | Renal colic · UTI · Urinary retention with catheterization |
| OB/GYN | Female lower abdominal / pelvic pain · Dysmenorrhea |
| Neuro | Stroke / TIA · Numbness / paresthesia · Dizziness / vertigo · Headache · Migraine |
| MSK | Low back pain · Neck pain |
| Trauma & Wounds | Trauma primary/secondary survey · Laceration repair · Extremity injury · Foot puncture / foreign body · Hand foreign body · Animal / human bite |
| Allergy | Urticaria · Anaphylaxis |
| Handover | Case received · Case endorsed |
| Medicolegal | Refusal / LAMA (general) · Epigastric pain refusing ECG/troponin · Chest pain refusing to wait for workup · Pancreatitis refusing admission · Pregnancy status before CT · Head injury external CT referral |

## Project layout

```text
index.html              page shell; lists the template files to load
assets/app.js           search, rendering, copy, settings, export
assets/styles.css       light/dark styles
templates/registry.js   categories, colors and the EDNV.add() helper (loaded first)
templates/<category>.js one file per specialty
scripts/validate.mjs    checks every template; run before pushing
.github/workflows/      runs the validator on every push
```

## Writing templates

Each template is an object inside its category file:

```js
EDNV.add("Neuro", [
  {
    id: "headache",                 // unique, kebab-case; used in links
    title: "Headache",
    keywords: "headache sah thunderclap …",   // extra search words
    pearls: ["Short clinical reminders — shown, never copied."],
    history: `…`,                   // note sections, all optional
    exam: `…`,
    mdm: `…`,
    procedure: `…`,
    disposition: `…`,
    extras: [{ label: "LAMA", text: `…` }],   // optional copyable blocks
    insurance: `…`                  // imaging / insurance justification
  }
]);
```

Rules that keep the notes clean:

1. **Write the final note, not instructions.** Anything addressed to the clinician ("consider…", "if applicable", "as appropriate", "as documented") goes into `pearls`. The validator rejects these phrases in note text.
2. **Open the history the same way:** `___-year-old male / female, medically free / known case of ___. Medications: ___. Allergies: NKDA / ___.`
3. **Write specific return precautions** in plain language the patient understands.
4. **Indent freely** inside the backticks — common indentation is removed automatically.
5. `{{doctor}}` is replaced by the name in Settings.
6. Adding a new category file? Add it to `CATEGORIES` in `templates/registry.js` **and** a `<script>` tag in `index.html`.

Check your changes:

```bash
node scripts/validate.mjs
```

To preview locally, serve the folder (for example `python3 -m http.server`) and open <http://localhost:8000>.

After changing any file, bump the `?v=` number on the `<script>`/`<link>` tags in `index.html` so browsers fetch the new version.

## Deployment

The site is served by GitHub Pages from the `main` branch root. `.nojekyll` makes Pages publish the files as they are.

## Disclaimer

These templates are documentation aids, not clinical guidelines. Pearls summarise widely used decision rules and guidance at the time of writing and may not match your local protocols. Edit every note to reflect the actual encounter, your own examination and results, and local policy. Do not enter patient-identifiable information.
