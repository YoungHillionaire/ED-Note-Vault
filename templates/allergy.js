EDNV.add("Allergy", [
  {
    id: "urticaria",
    title: "Urticaria / Acute Allergic Reaction",
    keywords: "urticaria hives allergic reaction allergy rash wheals pruritus itching angioedema antihistamine",
    pearls: [
      "Anaphylaxis is skin/mucosal involvement plus airway, breathing, circulation or persistent GI symptoms — or ABC compromise after a known allergen even without rash. If in doubt, give IM adrenaline.",
      "Isolated angioedema without hives (especially on ACE inhibitors) is usually bradykinin-mediated and does not respond to antihistamines or adrenaline as expected — airway watch and specialist advice.",
      "Non-sedating antihistamines (e.g. cetirizine, up to 4× standard dose for chronic urticaria under specialist advice) are first line; short steroid courses only for severe acute urticaria.",
      "Most acute urticaria has no identifiable cause; viral infection is the commonest trigger in children."
    ],
    history: `
      ___-year-old male / female, medically free / known case of ___. Medications (including ACE inhibitors, NSAIDs): ___. Known allergies: ___.

      Presented with ___ hours of an itchy raised rash starting on the ___ and spreading to ___.
      Possible trigger: food ___ / medication ___ / insect sting / new product / infection / none identified.
      Lip or facial swelling: no / yes.

      No tongue or throat swelling, throat tightness, voice change, difficulty swallowing or breathing, wheeze, dizziness, fainting, abdominal pain or vomiting.
      Previous similar reactions: no / yes.`,
    exam: `
      General: conscious, alert, oriented ×3, not in distress. GCS 15/15.
      Vitals: HR ___, BP ___/___, RR ___, SpO2 ___%, T ___ °C.
      HEENT: no lip, tongue or uvular swelling, no stridor, voice normal.
      Chest: equal air entry, no wheeze.
      CVS: S1 + S2, no murmur.
      Abdomen: soft, non-tender.
      CNS: no focal deficit.
      Skin: blanching urticarial wheals over ___.`,
    mdm: `
      Acute urticaria, likely triggered by ___ / no trigger identified.
      No features of anaphylaxis: airway, breathing and circulation unaffected, no GI symptoms.
      Treatment: ___ (antihistamine ___ / steroid ___).`,
    disposition: `
      Observed for ___ hours: rash improving, no airway or respiratory symptoms, vitals stable.

      Discharged home with ___ (non-sedating antihistamine ___ for ___ days ± prednisolone ___). Avoid suspected trigger.
      Follow-up: primary care; allergy clinic if recurrent or a specific trigger is suspected.

      Return immediately (call an ambulance) for: lip, tongue or throat swelling, difficulty breathing or swallowing, wheeze, hoarse voice, dizziness or fainting.
      Patient verbalized understanding.`
  },
  {
    id: "anaphylaxis",
    title: "Anaphylaxis",
    keywords: "anaphylaxis severe allergic reaction adrenaline epinephrine im angioedema stridor wheeze hypotension shock biphasic auto-injector epipen tryptase",
    pearls: [
      "IM adrenaline is first: adult/child > 12 years 500 micrograms (0.5 mL of 1 mg/mL) into the anterolateral thigh; repeat after 5 minutes if not improving. Two IM doses without response = refractory anaphylaxis pathway (adrenaline infusion, senior help).",
      "Lie the patient flat (or sitting if breathing is difficult); sudden standing can cause cardiovascular collapse.",
      "Antihistamines and steroids are not emergency treatments — they treat skin symptoms only.",
      "Observation (RCUK 2021): ≥ 2 h after resolution if good response to a single early dose, symptoms fully resolved, has auto-injectors and is supervised; ≥ 6 h if two doses needed or previous biphasic reaction; ≥ 12 h if severe reaction (> 2 doses), severe asthma, possible ongoing allergen absorption, poor access to emergency care, or presenting late at night.",
      "Discharge with two adrenaline auto-injectors and training, written action plan, and allergy clinic referral. Mast cell tryptase: first sample as soon as possible, second within 1–2 hours (no later than 4)."
    ],
    history: `
      ___-year-old male / female, medically free / known case of ___ (asthma: no / yes). Medications (beta-blockers / ACE inhibitors): ___. Known allergies: ___.

      Presented ___ minutes after exposure to ___ (food / medication / sting / ___) with ___ (urticaria / flushing / lip, tongue or throat swelling / voice change / difficulty breathing / wheeze / dizziness / fainting / abdominal pain / vomiting).
      Treatment before arrival: none / adrenaline auto-injector at ___ / ___.
      Previous anaphylaxis: no / yes. Carries auto-injector: no / yes.`,
    exam: `
      On arrival: GCS ___/15. HR ___, BP ___/___, RR ___, SpO2 ___% on ___, T ___ °C.

      A — lip / tongue / uvular swelling: ___. Stridor: no / yes. Voice: normal / hoarse.
      B — work of breathing ___. Wheeze: no / yes. Air entry ___.
      C — capillary refill ___ s. Skin: urticaria / flushing / angioedema over ___.
      Abdomen: soft / tender.`,
    mdm: `
      Anaphylaxis secondary to ___.
      Treatment:
      - IM adrenaline 500 micrograms anterolateral thigh at ___; second dose at ___ / not required.
      - High-flow oxygen; IV access; IV fluid bolus ___ mL (for hypotension / poor response).
      - Nebulized salbutamol for persistent wheeze / ___.
      - Antihistamine ___ for skin symptoms after stabilization.
      Mast cell tryptase: ___ and ___.
      Response: airway, breathing and circulation normalized at ___.`,
    disposition: `
      Observed for ___ hours after symptom resolution (meets observation criteria: ___). No recurrence. Vitals: HR ___, BP ___/___, SpO2 ___%.

      Discharged with:
      - Two adrenaline auto-injectors (___ micrograms), technique demonstrated and practiced.
      - Written anaphylaxis action plan; avoid ___.
      - Allergy / immunology clinic referral.

      Return precautions: symptoms can come back within 72 hours — use the auto-injector and call an ambulance for any breathing difficulty, throat or tongue swelling, wheeze, dizziness or fainting.
      Patient verbalized understanding.`,
    extras: [
      {
        label: "Admission / prolonged observation",
        text: `
          Requires admission / ≥ 12 h observation because: severe reaction requiring > 2 doses of adrenaline / severe asthma / previous biphasic reaction / ongoing allergen absorption / presented late / limited access to emergency care.
          Discussed with ___ Dr. ___ at ___.`
      }
    ]
  }
]);
