EDNV.add("ENT", [
  {
    id: "urti",
    title: "URTI / Viral Upper Respiratory Infection",
    keywords: "urti upper respiratory tract infection viral fever body pain myalgia sore throat pharyngitis cough coryza nasal congestion influenza flu covid common cold",
    pearls: [
      "Sore throat: use Centor or FeverPAIN to decide on antibiotics; most adult sore throats are viral.",
      "Red flags for deep neck infection: trismus, drooling, muffled 'hot potato' voice, uvular deviation, neck swelling or stridor — needs ENT, not discharge.",
      "Check SpO2, RR and chest exam before labelling 'URTI' — pneumonia and asthma exacerbations hide here.",
      "Consider influenza/COVID testing and antivirals in high-risk patients (pregnancy, elderly, immunosuppressed, chronic lung/heart disease)."
    ],
    history: `
      ___-year-old male / female, medically free / known case of ___. Allergies: NKDA / ___.

      Presented with ___ days of fever, myalgia, sore throat, cough and nasal congestion.
      Sick contacts: yes / no. Recent travel: yes / no.

      No shortness of breath, chest pain, wheeze, hemoptysis, ear pain, difficulty swallowing, drooling, voice change, neck swelling, rash, vomiting or diarrhea.`,
    exam: `
      General: conscious, alert, oriented ×3, not in distress, well-looking. GCS 15/15.
      Vitals: T ___ °C, HR ___, BP ___/___, RR ___, SpO2 ___% on room air.
      HEENT: pharyngeal erythema, no tonsillar exudate, uvula central, no trismus. Tympanic membranes normal bilaterally. Mucous membranes moist.
      Neck: supple, no tender cervical lymphadenopathy, no neck swelling.
      Chest: equal air entry bilaterally, no added sounds, no increased work of breathing.
      CVS: S1 + S2, no murmur.
      Abdomen: soft, non-tender, no organomegaly.
      CNS: no neck stiffness, no focal deficit.
      Skin: no rash.`,
    mdm: `
      Acute upper respiratory tract infection, likely viral.
      Differentials considered: influenza, COVID-19, streptococcal pharyngitis (Centor ___/4), sinusitis, lower respiratory tract infection.
      No clinical features of pneumonia, peritonsillar abscess or deep neck space infection.
      Investigations: ___ / not indicated.
      Antibiotics not indicated.`,
    disposition: `
      Reassessed after treatment: symptoms improved / unchanged. Vitals: T ___ °C, HR ___, SpO2 ___%.

      Discharged home in stable condition.
      Plan: paracetamol / ibuprofen as needed, oral fluids, rest. Expected course 7–10 days; cough may persist up to 3 weeks.

      Return precautions: shortness of breath, chest pain, difficulty swallowing or drooling, inability to keep fluids down, persistent fever beyond 3–5 days, drowsiness, or any worsening.
      Patient verbalized understanding and agreed with the plan.`
  },
  {
    id: "ear-foreign-body",
    title: "Ear Foreign Body — Removal",
    keywords: "ear foreign body fb cotton bud earbud bead insect cockroach external auditory canal crocodile alligator forceps removal syringing button battery",
    pearls: [
      "Button battery in the ear (or nose) is an emergency — urgent ENT removal; no irrigation.",
      "Live insect: drown it first with lidocaine 2% or mineral oil, then remove.",
      "Do not irrigate vegetable matter (it swells) or if TM perforation is possible.",
      "Round smooth objects (beads) are hard to grasp — use a right-angle hook or suction; stop after one or two failed attempts and refer to ENT rather than push it deeper.",
      "Always look at the other ear and both nostrils in children."
    ],
    history: `
      ___-year-old male / female, medically free / known case of ___. Allergies: NKDA / ___.

      Presented with a foreign body in the right / left ear for ___ hours / days. Reported object: cotton bud tip / earbud tip / bead / insect / other: ___.
      Previous removal attempts: none / at home / elsewhere.

      No ear pain, bleeding, discharge, hearing loss, tinnitus or vertigo.`,
    exam: `
      Alert and oriented, not in distress. GCS 15/15.

      Right / left ear: foreign body visible in the external auditory canal (___). No bleeding or discharge. No canal laceration seen. Tympanic membrane not visualized / intact.
      Contralateral ear: normal canal and tympanic membrane.`,
    mdm: `
      Foreign body in the right / left external auditory canal, suitable for removal in the ED.
      Procedure, risks (pain, canal abrasion, bleeding, tympanic membrane injury, incomplete removal) and alternatives explained; verbal consent obtained.`,
    procedure: `
      FOREIGN BODY REMOVAL — RIGHT / LEFT EAR
      Under direct vision with otoscope / headlight, foreign body removed intact using crocodile forceps / right-angle hook / suction.
      Post-removal: no residual foreign body. Canal: no / minor abrasion, no active bleeding. Tympanic membrane intact.
      Patient tolerated the procedure well. No immediate complications.`,
    disposition: `
      Discharged home in stable condition.
      Advised not to insert cotton buds or objects into the ear. Keep ear dry for ___ days if canal abraded.

      Return precautions: increasing ear pain, discharge, bleeding, hearing loss, dizziness or fever.
      ENT follow-up if symptoms persist. Patient verbalized understanding.`,
    extras: [
      {
        label: "Unsuccessful removal — ENT referral",
        text: `
          Removal attempted ___ time(s) with ___, unsuccessful. Further attempts withheld to avoid canal or tympanic membrane injury.
          Case discussed with ENT Dr. ___ at ___; plan: ___.`
      }
    ]
  }
]);
