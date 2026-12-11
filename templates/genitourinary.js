EDNV.add("Genitourinary", [
  {
    id: "renal-colic",
    title: "Renal Colic",
    keywords: "renal colic ureteric stone ureteral calculus flank loin to groin pain hematuria kidney stone nephrolithiasis ct kub",
    pearls: [
      "Infected obstructed kidney (fever + stone + obstruction) is a urological emergency — needs decompression, not discharge.",
      "Age > 50 with a first episode of 'renal colic': exclude AAA (bedside ultrasound or CT).",
      "Other admission triggers: solitary/transplant kidney with obstruction, AKI, pain or vomiting not controlled, bilateral obstruction, pregnancy.",
      "NSAIDs are first-line analgesia if renal function allows. Stones ≤ 5 mm usually pass; tamsulosin may help distal stones 5–10 mm (off-label).",
      "Pregnancy test before CT in women of reproductive age; ultrasound first in pregnancy."
    ],
    history: `
      ___-year-old male / female, medically free / known case of ___. Medications: ___. Allergies: NKDA / ___.

      Presented with ___ hours of sudden-onset, colicky right / left flank pain radiating to the groin, severity ___/10.
      Associated: nausea / vomiting / hematuria / dysuria / frequency / none.
      Previous kidney stones: no / yes — ___. Solitary kidney or renal disease: no.

      No fever, rigors, reduced urine output, abdominal distension, testicular pain or vaginal bleeding. LMP: ___ / not applicable.`,
    exam: `
      General: conscious, alert, oriented ×3, restless / comfortable. GCS 15/15.
      Vitals: T ___ °C, HR ___, BP ___/___, RR ___, SpO2 ___%.
      HEENT: mucous membranes moist, no pallor.
      Chest: equal air entry, no added sounds.
      CVS: S1 + S2, no murmur.
      Abdomen: soft, no guarding or rebound, no pulsatile mass. Right / left renal angle tenderness.
      Genitalia (males): normal, no testicular tenderness.
      CNS: no focal deficit.
      Extremities: femoral and distal pulses palpable and equal.`,
    mdm: `
      Clinical picture of right / left renal colic.
      Differentials considered: pyelonephritis, AAA, appendicitis, diverticulitis, biliary colic, ectopic pregnancy / ovarian torsion, testicular torsion.

      Urinalysis: blood ___, nitrites ___, leukocytes ___. Creatinine ___. CBC ___. β-hCG ___ / not applicable.
      Imaging: CT KUB / ultrasound — ___ mm stone at ___, mild / moderate / no hydronephrosis.
      No evidence of infection, AKI or other admission criteria.
      Analgesia given: ___.`,
    disposition: `
      Reassessed: pain controlled (___/10), tolerating oral fluids, afebrile.

      Discharged home with analgesia ___, antiemetic ___, ± tamsulosin ___. Strain urine and keep any stone for analysis. Normal fluid intake.
      Urology follow-up in ___ weeks with repeat imaging.

      Return precautions: fever or shivering, pain not controlled by tablets, persistent vomiting, passing little or no urine, fainting.
      Patient verbalized understanding.`,
    insurance: `
      CT KUB (NON-CONTRAST) — JUSTIFICATION
      Acute right / left flank pain radiating to the groin for ___ hours with hematuria on urinalysis and renal angle tenderness, consistent with suspected ureteric calculus.
      CT KUB is indicated to confirm the stone, define its size and position, assess for hydronephrosis/obstruction and exclude alternative diagnoses (including AAA in patients over 50). Findings determine urology referral, intervention or safe discharge.`
  },
  {
    id: "uti",
    title: "UTI / Cystitis",
    keywords: "uti urinary tract infection cystitis dysuria frequency urgency urine nitrites leukocytes",
    pearls: [
      "Simple cystitis is a diagnosis for non-pregnant women. UTI in men, pregnancy, catheters, recent instrumentation or immunosuppression is complicated — send culture and treat longer.",
      "Fever, flank pain, rigors or vomiting = pyelonephritis until proven otherwise.",
      "Urine dipstick is unreliable in patients over 65 and catheterized patients (asymptomatic bacteriuria is common).",
      "Choose antibiotics from local resistance data; check renal function before nitrofurantoin."
    ],
    history: `
      ___-year-old male / female, medically free / known case of ___. Medications: ___. Allergies: NKDA / ___.

      Presented with ___ days of dysuria, frequency and urgency, associated with suprapubic discomfort / visible hematuria / none.
      Pregnancy: no / possible — LMP ___. Recurrent UTIs: no / yes.

      No fever, rigors, flank pain, vomiting, vaginal discharge, urethral discharge or new sexual partner.`,
    exam: `
      General: conscious, alert, oriented ×3, not in distress. GCS 15/15.
      Vitals: T ___ °C, HR ___, BP ___/___, RR ___, SpO2 ___%.
      HEENT: mucous membranes moist.
      Chest: equal air entry, no added sounds.
      CVS: S1 + S2, no murmur.
      Abdomen: soft, mild suprapubic tenderness / non-tender, no guarding. No renal angle tenderness.
      CNS: no focal deficit.
      Skin: no rash.`,
    mdm: `
      Uncomplicated lower urinary tract infection (cystitis).
      Differentials considered: pyelonephritis, urethritis/STI, vaginitis, renal colic.
      Urinalysis: nitrites ___, leukocytes ___, blood ___. β-hCG: ___. Urine culture sent: yes / no.
      No features of pyelonephritis or sepsis.`,
    disposition: `
      Discharged home.
      Antibiotic: ___ for ___ days. Analgesia and fluids advised.

      Return precautions: fever, shivering, back or flank pain, vomiting, symptoms not improving after 48 hours, blood clots in urine.
      Follow-up with primary care for culture result.
      Patient verbalized understanding.`
  },
  {
    id: "urinary-retention",
    title: "Acute Urinary Retention — Catheterization",
    keywords: "acute urinary retention aur bph prostate foley catheter bladder scan catheterization trial without catheter twoc",
    pearls: [
      "Always ask about back pain, saddle numbness, leg weakness and bowel symptoms — cord compression and cauda equina present as retention.",
      "Common precipitants: anticholinergics, opioids, decongestants, alcohol, constipation, UTI, post-op/anesthesia.",
      "Residual > 1 L: monitor for post-obstructive diuresis and check renal function.",
      "Start an alpha-blocker (e.g. tamsulosin) for BPH and arrange a trial without catheter per urology.",
      "PSA is falsely raised after retention and catheterization — leave it to urology.",
      "Female retention is uncommon — look for a neurological, pelvic mass or medication cause."
    ],
    history: `
      ___-year-old male, known case of BPH / medically free / ___. Medications (including anticholinergics, opioids, decongestants): ___. Allergies: NKDA / ___.

      Presented with inability to pass urine for ___ hours with suprapubic pain. Preceding lower urinary tract symptoms: hesitancy / poor stream / nocturia / none.
      Previous retention: no / yes — ___. Constipation: no / yes.

      No back pain, saddle numbness, leg weakness, bowel incontinence, fever, dysuria, hematuria or recent surgery.`,
    exam: `
      General: conscious, alert, oriented ×3, in pain. GCS 15/15.
      Vitals: T ___ °C, HR ___, BP ___/___, RR ___, SpO2 ___%.
      HEENT: mucous membranes moist.
      Chest: equal air entry, no added sounds.
      CVS: S1 + S2, no murmur.
      Abdomen: palpable, tender distended bladder. Bladder scan: ___ mL.
      Genitalia: normal, no phimosis or meatal stenosis.
      DRE: prostate smooth / enlarged / nodular; anal tone normal / not performed.
      CNS: lower limbs power 5/5, sensation intact including saddle area, reflexes normal.`,
    mdm: `
      Acute urinary retention, likely secondary to BPH / ___.
      Differentials / causes considered: urethral stricture, clot retention, drug-induced, constipation, UTI, neurological cause (cauda equina / cord compression — no features).
      Plan: urethral catheterization. Investigations: urinalysis ___, renal function ___, CBC ___.`,
    procedure: `
      URETHRAL CATHETERIZATION
      Verbal consent obtained. Aseptic technique, lidocaine gel instilled.
      ___ Fr Foley catheter inserted without difficulty / with ___. Balloon inflated with 10 mL sterile water after urine flow confirmed.
      Residual volume drained: ___ mL, clear / blood-stained urine. Catheter secured, drainage bag attached.
      Significant relief of pain afterwards. No immediate complications.`,
    disposition: `
      Comfortable after catheterization. Urine output ___ mL/hour. Creatinine ___.

      Discharged home with catheter in situ and leg bag. Started on tamsulosin ___.
      Catheter care explained (keep bag below bladder, fluids, hygiene).
      Urology clinic / trial without catheter on ___.

      Return precautions: fever or shivering, catheter not draining, bypassing or blockage, blood clots, severe abdominal pain, confusion.
      Patient verbalized understanding.`,
    extras: [
      {
        label: "Orders / procedure codes",
        text: `
          Catheterization — Foley: code 8134B
          Catheter holder / Foley StatLock (FOL0101CE): code UR3292
          Labs: urinalysis / urine culture ___; renal function ___; CBC ___`
      }
    ]
  }
]);
