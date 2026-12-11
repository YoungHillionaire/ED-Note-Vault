EDNV.add("MSK", [
  {
    id: "low-back-pain",
    title: "Low Back Pain / Sciatica",
    keywords: "low back pain lbp sciatica radiculopathy lumbar cauda equina red flags slr straight leg raise mri",
    pearls: [
      "Cauda equina: bilateral sciatica, saddle numbness, new urinary retention or incontinence, bowel dysfunction, sexual dysfunction. Bladder scan (post-void residual) and emergency MRI — do not wait for complete loss of function.",
      "Other red flags: age > 50 with new pain, cancer history, fever / IV drug use / immunosuppression (spinal epidural abscess), osteoporosis or steroids (fracture), night or constant pain, weight loss, progressive neurological deficit.",
      "Abdominal aortic aneurysm and pyelonephritis present as back pain.",
      "Most mechanical back pain settles in 4–6 weeks; keep active. Avoid routine imaging without red flags."
    ],
    history: `
      ___-year-old male / female, medically free / known case of ___. Medications: ___. Allergies: NKDA / ___.

      Presented with ___ days of lower back pain, onset after ___ / no trigger, severity ___/10.
      Radiation: none / right / left leg below the knee. Leg numbness or tingling: no / yes — ___.

      No saddle numbness, urinary retention or incontinence, bowel incontinence, sexual dysfunction, bilateral leg symptoms or progressive weakness.
      No fever, weight loss, night pain, history of cancer, IV drug use, steroid use, osteoporosis or significant trauma.`,
    exam: `
      General: conscious, alert, oriented ×3, in pain / comfortable. GCS 15/15.
      Vitals: T ___ °C, HR ___, BP ___/___.
      Chest: equal air entry, no added sounds.
      CVS: S1 + S2, no murmur.
      Abdomen: soft, non-tender, no pulsatile mass. Bladder scan post-void residual: ___ mL / not indicated.
      Back: paraspinal tenderness over ___, no midline bony tenderness, no step, range of movement limited by pain. Straight leg raise: negative / positive on the right / left at ___°.
      CNS: lower limbs power 5/5 bilaterally (hip flexion, knee extension, ankle dorsiflexion, great toe extension, plantarflexion). Sensation intact including saddle area. Knee and ankle reflexes present and symmetrical. Gait normal / antalgic.
      Extremities: distal pulses palpable and equal.
      Skin: no rash over the back.`,
    mdm: `
      Mechanical low back pain / lumbar radiculopathy (sciatica) affecting the right / left ___ nerve root.
      Differentials considered: cauda equina syndrome, spinal infection, vertebral fracture, malignancy, AAA, renal colic, pyelonephritis.
      No red flags and normal neurological examination. Imaging not indicated.`,
    disposition: `
      Reassessed after analgesia: pain improved to ___/10, mobilizing independently.

      Discharged home with analgesia ___. Stay active, avoid bed rest, gradual return to normal activity. Physiotherapy referral.
      Follow-up: primary care in 1–2 weeks.

      Return immediately for: numbness around the back passage or genitals, problems passing or controlling urine or stool, new or worsening leg weakness, symptoms in both legs, fever, or uncontrolled pain.
      Patient verbalized understanding.`,
    extras: [
      {
        label: "Counselling — spinal services and transfer",
        text: `
          Patient and family counselled:
          1. If admission is needed for pain control, there is no full-time spinal surgeon at this facility; orthopedic admission may not be possible and transfer to an appropriate facility may be required.
          2. If MRI shows cauda equina syndrome or another surgical spinal emergency, transfer to SMC for neurosurgical / spinal surgical care will be required.
          Patient verbalized understanding and agreed to proceed with imaging.`
      }
    ]
  },
  {
    id: "neck-pain",
    title: "Neck Pain / Cervicalgia",
    keywords: "neck pain cervicalgia cervical spine neck spasm stiffness torticollis radiculopathy canadian c-spine rule whiplash",
    pearls: [
      "After trauma use the Canadian C-spine rule (or NEXUS) and document it before clearing the neck clinically.",
      "Neck pain + headache or neurological symptoms (especially after minor trauma, manipulation or sport): cervical artery dissection.",
      "Fever with neck pain: meningitis, epidural abscess, retropharyngeal or deep neck infection.",
      "Atraumatic neck pain with progressive arm/leg weakness, gait change or bladder symptoms suggests myelopathy — needs MRI."
    ],
    history: `
      ___-year-old male / female, medically free / known case of ___. Medications: ___. Allergies: NKDA / ___.

      Presented with ___ days of right / left / central neck pain, onset sudden / gradual, after ___ / no trigger, radiating to the shoulder / arm / none. Severity ___/10. Worse with movement.
      Trauma: none / ___ (mechanism).
      Arm numbness, tingling or weakness: no / yes — ___.

      No fever, severe or sudden headache, visual disturbance, dizziness, difficulty walking, bladder or bowel symptoms, weight loss or history of cancer.`,
    exam: `
      General: conscious, alert, oriented ×3, not in distress. GCS 15/15.
      Vitals: T ___ °C, HR ___, BP ___/___.
      HEENT: throat normal.
      Neck: no midline tenderness, no step. Right / left paraspinal and trapezius tenderness with spasm. Range of movement reduced by pain, especially rotation to the right / left. No meningism. No neck swelling or lymphadenopathy.
      Chest: equal air entry, no added sounds.
      CVS: S1 + S2, no murmur.
      Abdomen: soft, non-tender.
      CNS: upper limbs power 5/5, sensation intact, biceps / triceps / supinator reflexes symmetrical. Lower limbs power 5/5, reflexes normal, plantars flexor. Gait normal.`,
    mdm: `
      Acute mechanical neck pain with paraspinal muscle spasm / cervical radiculopathy (___).
      Differentials considered: cervical spine injury, disc herniation, cervical artery dissection, meningitis, deep neck infection, myelopathy, referred cardiac pain.
      Canadian C-spine rule (if trauma): ___. Imaging: not indicated / ___.
      No red flags and normal neurological examination.`,
    disposition: `
      Reassessed after analgesia: pain improved, range of movement improved.

      Discharged home with analgesia ___ ± short-course muscle relaxant ___. Gentle neck movement, local heat, avoid prolonged static postures.
      Follow-up: primary care / physiotherapy in 1–2 weeks.

      Return precautions: new arm or leg weakness or numbness, difficulty walking, bladder or bowel problems, fever with neck stiffness, severe headache, dizziness, double vision or slurred speech.
      Patient verbalized understanding.`
  }
]);
