EDNV.add("Cardiovascular", [
  {
    id: "chest-pain",
    title: "Chest Pain",
    keywords: "chest pain acs nstemi stemi mi angina troponin ecg heart score pe aortic dissection pneumothorax pericarditis",
    pearls: [
      "ECG within 10 minutes of arrival; repeat with any change in pain. Look for posterior and right-sided changes when the standard ECG is equivocal.",
      "Use a validated pathway (HEART score with serial high-sensitivity troponin per your lab's 0/1h or 0/3h algorithm). A single troponin taken < 3 h from onset does not exclude MI.",
      "Women, diabetics and the elderly often present atypically — epigastric pain, dyspnea or fatigue alone.",
      "Before blaming the heart or the chest wall, think dissection (tearing pain, pulse/BP differential, neuro deficit), PE (Wells/PERC) and pneumothorax.",
      "Chest-wall tenderness does not exclude ACS."
    ],
    history: `
      ___-year-old male / female, known case of ___ / medically free. Medications: ___. Allergies: NKDA / ___.
      Cardiac risk factors: hypertension / diabetes / dyslipidemia / smoking / family history of premature CAD / known CAD / none.

      Presented with chest pain since ___ (onset at rest / on exertion), duration ___.
      Character: pressure / tightness / sharp / burning / tearing. Site: ___. Radiation: none / left arm / jaw / back. Severity ___/10.
      Associated: shortness of breath / diaphoresis / nausea / palpitations / none.
      Aggravating: exertion / breathing / position / movement. Relieving: rest / ___.
      Previous similar episodes: no / yes — previous workup: ___.

      No syncope, hemoptysis, unilateral leg swelling, recent surgery or immobilization, or fever.`,
    exam: `
      General: conscious, alert, oriented ×3, not in distress / in pain, not diaphoretic. GCS 15/15.
      Vitals: HR ___, BP right arm ___/___, left arm ___/___, RR ___, SpO2 ___%, T ___ °C.
      HEENT: no pallor, no cyanosis.
      Neck: JVP not raised, trachea central.
      Chest: equal expansion and air entry, no added sounds. No chest wall tenderness.
      CVS: S1 + S2, no murmur, no rub. Peripheral pulses palpable and equal in both arms.
      Abdomen: soft, non-tender, no pulsatile mass.
      CNS: no focal deficit.
      Extremities: no calf swelling or tenderness, no pedal edema.
      Skin: warm, well perfused, capillary refill < 2 s.`,
    mdm: `
      Acute chest pain. Differentials considered: ACS, PE, aortic dissection, pneumothorax, pericarditis/myocarditis, pneumonia, esophageal and musculoskeletal causes.

      ECG (___ min after arrival): ___ — no acute ischemic changes / ___.
      High-sensitivity troponin: 0 h ___ ng/L, ___ h ___ ng/L.
      Chest X-ray: ___.
      HEART score: ___ (History ___, ECG ___, Age ___, Risk factors ___, Troponin ___).

      Impression: ___.`,
    disposition: `
      Reassessed: pain-free / pain ___/10. Repeat ECG: unchanged.

      Low-risk chest pain with serial troponins below the rule-out threshold and no ischemic ECG changes. Safe for discharge with outpatient follow-up.
      Advised to avoid strenuous exertion until reviewed.
      Follow-up: primary care / cardiology clinic within ___ days for further risk stratification.

      Return precautions: recurrent or worsening chest pain, pain at rest lasting more than 10 minutes, shortness of breath, sweating, palpitations, fainting. Call an ambulance rather than drive.
      Patient verbalized understanding and agreed with the plan.`,
    extras: [
      {
        label: "Admission / cardiology referral",
        text: `
          Ongoing concern for ACS: ___ (dynamic ECG changes / rising troponin / high HEART score / ongoing pain).
          Treatment given: aspirin ___ mg, ___. Case discussed with cardiology Dr. ___ at ___. Plan: admission to ___ / transfer to ___.`
      }
    ]
  },
  {
    id: "dvt",
    title: "Suspected DVT / Unilateral Leg Swelling",
    keywords: "dvt deep vein thrombosis unilateral leg swelling calf swelling calf pain doppler ultrasound wells d-dimer ocp venous thrombosis",
    pearls: [
      "Document a two-level Wells score. DVT 'unlikely' (≤ 1): D-dimer first. DVT 'likely' (≥ 2): proximal leg vein ultrasound; D-dimer is not a rule-out test here.",
      "If ultrasound cannot be done within 4 hours in a 'likely' patient: take D-dimer, give interim therapeutic anticoagulation (check renal function and bleeding risk) and book the scan within 24 hours.",
      "Negative proximal ultrasound with positive D-dimer in a 'likely' patient: repeat ultrasound in 6–8 days.",
      "Always ask about PE symptoms; check for a ruptured Baker's cyst, cellulitis and compartment syndrome as alternatives.",
      "Phlegmasia (massive swelling, blue/white painful leg) is limb-threatening — vascular surgery now."
    ],
    history: `
      ___-year-old male / female, medically free / known case of ___. Medications: ___. Allergies: NKDA / ___.

      Presented with right / left leg swelling since ___, associated with calf pain / tightness / none.
      Risk factors: recent surgery / immobilization or cast / long-haul travel / active cancer / previous DVT or PE / pregnancy or postpartum / OCP or HRT / known thrombophilia / none.

      No trauma. No chest pain, shortness of breath, hemoptysis, palpitations or syncope.`,
    exam: `
      General: conscious, alert, oriented ×3, not in distress. GCS 15/15.
      Vitals: HR ___, BP ___/___, RR ___, SpO2 ___%, T ___ °C.
      HEENT: no pallor, no cyanosis.
      Neck: JVP not raised.
      Chest: equal air entry, no added sounds, no pleural rub.
      CVS: S1 + S2, no murmur.
      Abdomen: soft, non-tender, no masses.
      CNS: no focal deficit.
      Extremities: right / left leg swollen compared with the other side; calf circumference ___ cm vs ___ cm (10 cm below tibial tuberosity). Pitting edema: yes / no. Calf tenderness / tenderness along the deep veins: yes / no. Collateral superficial veins: yes / no. Distal pulses palpable, capillary refill < 2 s, sensation intact.
      Skin: no erythema, warmth or wound over the leg.`,
    mdm: `
      Acute unilateral leg swelling; concern for DVT.
      Wells DVT score: ___ → DVT likely / unlikely.
      Differentials: DVT, cellulitis, ruptured Baker's cyst, muscle strain or hematoma, superficial thrombophlebitis, venous insufficiency, lymphedema.
      No clinical features of PE.

      D-dimer: ___. Venous Doppler ultrasound: ___.`,
    disposition: `
      DVT excluded by ___ (negative D-dimer with unlikely Wells / negative proximal ultrasound).
      Alternative impression: ___. Treatment: ___.
      Follow-up with primary care in ___ days.

      Return precautions: chest pain, shortness of breath, coughing blood, fainting, increasing leg swelling or pain, leg color change or numbness.
      Patient verbalized understanding.`,
    extras: [
      {
        label: "DVT confirmed — anticoagulation",
        text: `
          Ultrasound: ___ (proximal / distal) DVT of the right / left leg.
          Provoked / unprovoked. Bleeding risk assessed; renal function: creatinine ___ (CrCl ___). Weight ___ kg.
          Started on ___ (dose ___). Counselled on bleeding risks and signs of PE.
          Follow-up: anticoagulation / hematology / primary care clinic on ___.`
      },
      {
        label: "Scan not available today — interim anticoagulation",
        text: `
          DVT likely (Wells ___). Ultrasound not available within 4 hours. D-dimer ___.
          Interim therapeutic anticoagulation given: ___. Ultrasound booked for ___. Advised to return for the scan and for any PE symptoms.`
      }
    ],
    insurance: `
      VENOUS DOPPLER ULTRASOUND — JUSTIFICATION
      Acute unilateral right / left leg swelling (calf circumference difference ___ cm) with calf tenderness, Wells score ___ (DVT likely) / positive D-dimer, and risk factors: ___.
      Compression ultrasound of the leg veins is indicated to confirm or exclude DVT, which determines the need for anticoagulation.`
  },
  {
    id: "syncope",
    title: "Syncope / Near Syncope",
    keywords: "syncope near syncope presyncope collapse faint vasovagal orthostatic arrhythmia seizure canadian syncope risk score driving",
    pearls: [
      "Every syncope gets an ECG: look for QTc, Brugada pattern, pre-excitation, AV block, HCM/LVH, epsilon waves and ischemia.",
      "High risk: exertional or supine syncope, palpitations before, no prodrome, chest pain, new dyspnea, structural heart disease, family history of sudden death < 40, abnormal ECG, older age.",
      "Use the Canadian Syncope Risk Score to support disposition.",
      "Seizure clues: lateral tongue bite, post-ictal confusion, head turning, prolonged jerking. Brief myoclonic jerks are common in simple faints.",
      "Women of reproductive age: pregnancy test (ruptured ectopic). Older patients: think GI bleed, AAA, PE."
    ],
    history: `
      ___-year-old male / female, medically free / known case of ___. Medications: ___. Allergies: NKDA / ___.

      Presented after a transient loss of consciousness / near syncope at ___ while standing / sitting / lying / exercising / ___.
      Prodrome: lightheadedness / nausea / sweating / tunnel vision / none. Palpitations or chest pain before: no / yes.
      Duration of unconsciousness: ___ (witness: ___). Jerking: none / brief / prolonged. Tongue bite / incontinence: no / yes. Recovery: immediate / slow, confusion afterwards: no / yes.
      Injury sustained: none / ___.

      No previous episodes / previous episodes: ___. Family history of sudden cardiac death: no / yes.
      No chest pain, shortness of breath, headache, focal weakness, melena or vaginal bleeding.`,
    exam: `
      General: conscious, alert, oriented ×3, back to baseline. GCS 15/15.
      Vitals: HR ___, BP ___/___, RR ___, SpO2 ___%, T ___ °C. Capillary glucose ___ mmol/L.
      Orthostatic BP: lying ___/___ (HR ___), standing at 3 min ___/___ (HR ___).
      HEENT: no pallor, mucous membranes moist, no tongue bite. No scalp hematoma or laceration.
      Neck: JVP not raised, no carotid bruit.
      Chest: equal air entry, no added sounds.
      CVS: S1 + S2, no murmur (no ejection systolic murmur). Pulse regular.
      Abdomen: soft, non-tender, no pulsatile mass.
      CNS: no focal deficit, normal speech and gait.
      Extremities: no calf swelling or tenderness. Injuries: none / ___.`,
    mdm: `
      Syncope, most likely vasovagal / orthostatic / situational / unclear cause.
      Differentials considered: arrhythmia, structural heart disease, ACS, PE, hemorrhage, seizure, hypoglycemia.

      ECG: rate ___, rhythm ___, PR ___ ms, QRS ___ ms, QTc ___ ms. No pre-excitation, Brugada pattern, heart block or ischemic changes.
      Bloods: Hb ___, glucose ___, electrolytes ___. β-hCG: ___ / not applicable.
      Canadian Syncope Risk Score: ___ (low / medium / high risk).
      High-risk features: none / ___.`,
    disposition: `
      Remained well on reassessment, mobilized without symptoms.
      Low-risk syncope, safe for discharge.
      Advice: hydration, avoid prolonged standing, sit or lie down at the first warning symptoms.
      Driving: advised not to drive until reviewed according to local regulations.
      Follow-up: primary care / cardiology clinic ___.

      Return precautions: recurrent fainting, fainting during exercise or while lying down, palpitations, chest pain, shortness of breath, seizure.
      Patient verbalized understanding.`
  }
]);
