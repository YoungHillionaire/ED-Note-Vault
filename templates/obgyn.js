EDNV.add("OB/GYN", [
  {
    id: "lower-abdominal-pain-female",
    title: "Lower Abdominal / Pelvic Pain — Female",
    keywords: "lower abdominal pain pelvic pain female ectopic pregnancy ovarian torsion ovarian cyst pid appendicitis beta hcg",
    pearls: [
      "Pregnancy test for every woman of reproductive age — 'no chance of pregnancy' is not a result. Positive test + pain = ectopic until proven otherwise.",
      "Ruptured ectopic can present with normal vitals (young patients compensate) — shoulder-tip pain, syncope and free fluid on ultrasound are the clues.",
      "Ovarian torsion: sudden severe unilateral pain with vomiting; Doppler flow does not exclude it. Gynecology review on clinical suspicion.",
      "PID: cervical motion, uterine or adnexal tenderness in a sexually active woman is enough to treat empirically."
    ],
    history: `
      ___-year-old female, G___P___, medically free / known case of ___. Medications / contraception: ___. Allergies: NKDA / ___.

      Presented with ___ hours / days of right / left / bilateral / suprapubic lower abdominal pain, onset sudden / gradual, severity ___/10.
      LMP: ___ (regular / irregular cycle). Sexually active: yes / no.
      Associated: nausea / vomiting / vaginal bleeding / vaginal discharge / dysuria / fever / none.

      No syncope, shoulder-tip pain, heavy vaginal bleeding, dyspareunia or bowel symptoms.`,
    exam: `
      General: conscious, alert, oriented ×3, not in distress. GCS 15/15.
      Vitals: T ___ °C, HR ___, BP ___/___, RR ___, SpO2 ___%.
      HEENT: no pallor, mucous membranes moist.
      Chest: equal air entry, no added sounds.
      CVS: S1 + S2, no murmur.
      Abdomen: soft, tender in the ___, no guarding or rebound, no masses, no RIF tenderness.
      Pelvic examination (chaperone ___ present): not performed / no cervical motion tenderness, no adnexal tenderness or mass, no abnormal discharge or bleeding.
      CNS: no focal deficit.`,
    mdm: `
      Acute lower abdominal pain in a woman of reproductive age.
      Differentials considered: ectopic pregnancy, ovarian torsion, ruptured / hemorrhagic ovarian cyst, PID / tubo-ovarian abscess, appendicitis, UTI, renal colic.

      Urine / serum β-hCG: negative / positive. Urinalysis: ___. CBC ___, CRP ___.
      Pelvic ultrasound: ___ / not performed.
      No evidence of ectopic pregnancy, torsion or surgical abdomen on current assessment.
      Impression: ___.`,
    disposition: `
      Reassessed after analgesia: pain ___/10, abdomen soft.

      Discharged home with analgesia ___. Follow-up with OB/GYN / primary care in ___ days.

      Return precautions: severe or one-sided pain, fainting or dizziness, shoulder-tip pain, heavy vaginal bleeding, fever, persistent vomiting.
      Patient verbalized understanding.`,
    extras: [
      {
        label: "Positive pregnancy test — gynecology referral",
        text: `
          β-hCG positive (quantitative ___ IU/L). Pregnancy of unknown location / ___ on ultrasound.
          Hemodynamically stable / unstable. Blood group and Rh: ___.
          Case discussed with OB/GYN Dr. ___ at ___. Plan: ___.`
      }
    ]
  },
  {
    id: "dysmenorrhea",
    title: "Dysmenorrhea / Painful Periods",
    keywords: "dysmenorrhea dysmenorrhoea period pain menstrual cramps pelvic pain primary secondary endometriosis",
    pearls: [
      "Primary dysmenorrhea starts within a few years of menarche, with the period, and lasts 1–3 days. New, worsening or mid-cycle pain suggests secondary causes (endometriosis, fibroids, adenomyosis, PID).",
      "Pregnancy test before calling pain 'period pain' — bleeding may be a threatened miscarriage or ectopic.",
      "NSAIDs started at the onset of bleeding are first line; check for asthma, peptic ulcer and renal disease."
    ],
    history: `
      ___-year-old female, medically free / known case of ___. Contraception: ___. Allergies: NKDA / ___.

      Presented with crampy lower abdominal pain starting with her period on ___, severity ___/10, radiating to the back / thighs / none.
      LMP: ___. Cycle: regular every ___ days, bleeding ___ days. Similar pain with previous periods: yes / no.
      Associated: nausea / vomiting / diarrhea / none.

      No fever, abnormal discharge, dyspareunia, intermenstrual or post-coital bleeding, heavy bleeding with clots, syncope or shoulder-tip pain.`,
    exam: `
      General: conscious, alert, oriented ×3, not in distress. GCS 15/15.
      Vitals: T ___ °C, HR ___, BP ___/___.
      HEENT: no pallor.
      Chest: equal air entry, no added sounds.
      CVS: S1 + S2, no murmur.
      Abdomen: soft, mild suprapubic tenderness, no guarding or rebound, no masses.
      Pelvic examination: not indicated / findings ___.`,
    mdm: `
      Primary dysmenorrhea.
      Differentials considered: ectopic pregnancy, miscarriage, ovarian torsion or cyst, PID, endometriosis, appendicitis, UTI.
      β-hCG: negative. Urinalysis: ___.
      No features of acute gynecological or surgical emergency.`,
    disposition: `
      Reassessed after analgesia: pain improved to ___/10.

      Discharged home. Plan: NSAID ___ with food at the start of bleeding, ± paracetamol, local heat.
      Follow-up with primary care / gynecology clinic if pain recurs each cycle, is worsening, or does not respond to treatment.

      Return precautions: severe or one-sided pain, heavy bleeding, fever, fainting, abnormal discharge.
      Patient verbalized understanding.`
  }
]);
