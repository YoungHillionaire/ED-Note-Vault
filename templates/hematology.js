EDNV.add("Hematology", [
  {
    id: "sickle-cell-voc",
    title: "Sickle Cell Disease — Vaso-occlusive Crisis (VOC)",
    keywords: "sickle cell disease scd voc vaso-occlusive crisis painful crisis hbss bone pain acute chest syndrome analgesia opioid admission transfer smc hematology",
    pearls: [
      "First analgesic dose within 1 hour of arrival, then reassess every 30–60 minutes (ASH 2020). Do not wait for blood results to treat pain.",
      "VOC is a clinical diagnosis: normal vitals or blood results do not exclude it. Compare Hb with the patient's baseline.",
      "Look for what is not simple VOC: acute chest syndrome, sepsis, stroke, splenic sequestration, aplastic crisis, osteomyelitis / septic arthritis, biliary disease, priapism.",
      "Fever, chest symptoms or SpO2 below baseline: get a CXR, take cultures and start antibiotics early.",
      "Avoid fluid overload — it can contribute to acute chest syndrome. Give oxygen for hypoxia, not routinely.",
      "Check G6PD status, renal function and pregnancy status before choosing medications. Monitor sedation and respiratory rate after opioids.",
      "Call SMC early if transfer looks likely; do not delay transfer of an unstable patient for the full workup."
    ],
    history: `
      ___-year-old male / female, known case of sickle cell disease (HbSS / HbS-beta thalassemia / ___). Medications: hydroxyurea / folic acid / ___. Allergies: NKDA / ___. G6PD: normal / deficient / unknown.
      Accompanied by: mother / ___.

      Presented with pain in the ___ since ___, severity ___/10, similar to / different from previous crises.
      Trigger: cold / dehydration / infection / exertion / stress / none identified.
      Analgesia taken before arrival: ___ at ___.
      Baseline Hb: ___ g/dL. Last crisis: ___. Last admission: ___. Last transfusion: ___.
      Previous acute chest syndrome / stroke / ICU admission / splenectomy: none / ___.
      LMP: ___ / not applicable.

      No fever, cough, chest pain, shortness of breath, headache, weakness, speech or visual disturbance, abdominal pain, vomiting, dark urine, joint swelling or priapism.`,
    exam: `
      General: conscious, alert, oriented ×3, in pain. GCS 15/15.
      Vitals: HR ___, BP ___/___, RR ___, SpO2 ___% on room air, T ___ °C. Pain ___/10.
      HEENT: no marked pallor, no jaundice above baseline, mucous membranes moist.
      Neck: supple, no meningeal signs.
      Chest: equal air entry, no crackles or wheeze, no respiratory distress.
      CVS: S1 + S2, no new murmur.
      Abdomen: soft, non-tender, spleen not palpable.
      CNS: no focal deficit.
      Extremities: tenderness over ___. No joint swelling, redness or warmth, no calf swelling.
      Skin: warm, well perfused, capillary refill < 2 s, no leg ulcers.`,
    mdm: `
      Known sickle cell disease with symptoms of vaso-occlusive crisis. Differentials considered: acute chest syndrome, infection / sepsis, osteomyelitis / septic arthritis, splenic sequestration, aplastic crisis, stroke, thromboembolism.

      Analgesia: ___ at ___, ___ at ___. Fluids: oral / IV ___.
      Labs: Hb ___ (baseline ___), WBC ___, platelets ___, reticulocytes ___%, bilirubin ___, LDH ___, creatinine ___, CRP ___. Pregnancy test: ___ / not applicable.
      Chest X-ray: ___ / not indicated.

      Plan explained to the patient and her / his mother: basic workup and analgesia will be given in the ED, followed by reassessment. If pain persists despite treatment or the blood results are abnormal, admission for management of VOC will be required.
      Explained that sickle cell disease patients are not admitted at this facility because there is no full-time hematology service. If admission is required, the patient will be transferred to SMC.
      Possible complications of VOC explained, including acute chest syndrome, severe infection, stroke and worsening anemia.
      Patient and mother understood and agreed with the plan. Questions answered.

      Impression: ___.`,
    disposition: `
      Reassessed at ___: pain ___/10 (from ___/10). Vitals: HR ___, BP ___/___, RR ___, SpO2 ___% on room air, T ___ °C.

      Pain controlled on oral analgesia, vitals stable, tolerating fluids, blood results at baseline. Safe for discharge.
      Discharge medications: ___. Advised regular fluids, rest, warmth and avoiding known triggers.
      Follow-up: hematology clinic within ___ days.

      Return precautions: fever 38 °C or above, chest pain, cough or shortness of breath, pain not controlled by medication, severe headache, weakness, numbness, trouble speaking or seeing, increasing paleness or jaundice, abdominal swelling, repeated vomiting, painful erection lasting more than 2 hours.
      Patient and mother verbalized understanding and agreed with the plan.`,
    extras: [
      {
        label: "Transfer to SMC",
        text: `
          Admission required for VOC because of: persistent pain despite ___ doses of analgesia / abnormal blood results (___) / ___.
          Sickle cell disease patients are not admitted at this facility as there is no full-time hematology service. Transfer to SMC explained to the patient and mother, who understood and agreed.
          Case discussed with Dr. ___ at SMC (specialty ___) at ___. Accepted: yes / no.
          Treatment before transfer: ___. Last opioid dose: ___ at ___.
          Vitals on leaving: HR ___, BP ___/___, RR ___, SpO2 ___% on ___, T ___ °C. Pain ___/10. GCS ___/15.
          Transferred by: ambulance with nurse / doctor escort / ___. Referral letter, results and images sent. Left ED at ___.`
      },
      {
        label: "Refusal of transfer / admission",
        text: `
          Transfer to SMC for admission recommended for VOC. Risks of refusing explained, including uncontrolled pain, acute chest syndrome, sepsis, stroke, organ failure and death.
          Capacity: patient alert and oriented, understands the information, retains it, weighs the risks and benefits and communicates a clear decision. Not sedated by analgesia. Patient has capacity for this decision.
          Patient / legal guardian declined. Reason: ___. Alternatives offered: ___. Accepted: ___ / none.
          Told they can return at any time. Return precautions given.
          LAMA form signed / declined to sign. Witness: ___. Discussed with senior Dr. ___ / not required.`
      }
    ]
  }
]);
