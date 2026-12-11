EDNV.add("Neuro", [
  {
    id: "stroke-tia",
    title: "Stroke / TIA / Transient Neurological Deficit",
    keywords: "stroke tia transient ischemic attack cva cerebrovascular weakness numbness facial droop dysarthria aphasia visual loss nihss last known well thrombolysis code stroke",
    pearls: [
      "Last known well is the clock for thrombolysis/thrombectomy — pin it down with times, not 'this morning'.",
      "Check glucose first; hypoglycemia is the commonest mimic.",
      "Resolved symptoms are still an emergency — TIA carries a high early stroke risk. Specialist review within 24 hours; start antiplatelet once hemorrhage is excluded and as advised by the stroke service.",
      "Posterior circulation strokes (vertigo, ataxia, diplopia, dysarthria) are missed with a 'normal' NIHSS and normal CT — examine gait and do HINTS.",
      "Anticoagulated patient: time of last dose changes thrombolysis eligibility."
    ],
    history: `
      ___-year-old male / female, known case of ___ / medically free. Medications: ___. Antiplatelet / anticoagulant: ___, last dose ___. Allergies: NKDA / ___.

      Brought by ___ with sudden-onset right / left weakness / numbness of the face / arm / leg, slurred speech / word-finding difficulty / visual loss / imbalance.
      Last known well: ___ (date/time). Symptom onset witnessed: yes / no.
      Course: resolved after ___ minutes / improving / persistent / worsening.
      Associated: headache / vertigo / vomiting / chest pain / palpitations / none.

      No seizure, head injury or loss of consciousness.
      Previous stroke / TIA: no / yes. Risk factors: hypertension / diabetes / dyslipidemia / atrial fibrillation / smoking / IHD.`,
    exam: `
      General: GCS ___/15 (E_ V_ M_).
      Vitals: HR ___ (regular / irregular), BP ___/___, RR ___, SpO2 ___%, T ___ °C. Capillary glucose ___ mmol/L.
      HEENT: no head injury, no tongue bite.
      Neck: no carotid bruit, no neck stiffness.
      Chest: equal air entry, no added sounds.
      CVS: S1 + S2, no murmur.
      Abdomen: soft, non-tender.
      CNS:
        Speech: normal / dysarthria / aphasia. Facial symmetry: symmetrical / right / left lower facial weakness.
        Visual fields: full / ___. Eye movements: full, no nystagmus.
        Power: right UL ___/5, left UL ___/5, right LL ___/5, left LL ___/5. Pronator drift: none / right / left.
        Sensation: intact / reduced over ___.
        Coordination: finger-nose and heel-shin normal / abnormal. Gait: normal / ataxic / not assessed.
        Plantars: flexor / extensor ___.
        NIHSS: ___.
      Extremities: no calf swelling, no edema.`,
    mdm: `
      Acute focal neurological deficit, concerning for ischemic stroke / TIA. Onset / last known well ___ — within / outside the reperfusion window.
      Mimics considered: hypoglycemia, seizure with post-ictal paresis, migraine with aura, intracranial hemorrhage, tumor, sepsis.

      Stroke pathway activated at ___. CT brain ± CTA head and neck: ___.
      ECG: ___ (AF: yes / no). Bloods: CBC, renal function, electrolytes, coagulation, glucose ___.
      Discussed with stroke / neurology team Dr. ___ at ___: ___.`,
    disposition: `
      Reassessed: neurological status ___. NIHSS ___.
      Plan: admission under ___ / transfer to stroke-capable center / thrombolysis ___ / TIA clinic.

      If discharged after specialist review: aspirin / antiplatelet ___ started, TIA clinic within 24 hours, no driving until reviewed.
      Return precautions: call an ambulance immediately for any new or recurrent weakness, numbness, facial droop, speech or vision problems, imbalance or severe headache.
      Patient / family verbalized understanding.`,
    extras: [
      {
        label: "Leaving against medical advice (LAMA)",
        text: `
          Patient requested to leave before completion of stroke / TIA assessment.
          Capacity assessed: understands, retains and weighs the information and communicates a decision — has capacity.
          Explained that symptoms may represent a stroke or TIA and that leaving risks a further stroke, permanent disability or death; recommended imaging, specialist review and admission ___.
          Alternatives offered: ___. Patient still declined. Advised to call an ambulance immediately if symptoms recur. LAMA form signed / declined to sign. Witness: ___.`
      }
    ],
    insurance: `
      CT BRAIN ± CTA HEAD/NECK — JUSTIFICATION
      Sudden-onset focal neurological deficit (___) with last known well at ___.
      Urgent CT brain is required to exclude intracranial hemorrhage and assess for acute ischemic stroke before any reperfusion therapy. CTA head and neck identifies large-vessel occlusion (thrombectomy eligibility) and significant carotid/vertebral disease.`
  },
  {
    id: "numbness",
    title: "Numbness / Paresthesia / Sensory Deficit",
    keywords: "numbness tingling paresthesia paraesthesia sensory deficit hand foot face limb stroke tia neuropathy radiculopathy carpal tunnel calcium magnesium",
    pearls: [
      "Pattern is everything: hemibody or face + arm = central until proven otherwise; dermatome = root; single nerve territory = peripheral; glove-and-stocking = neuropathy; perioral + both hands = hyperventilation or hypocalcemia.",
      "Pure sensory stroke exists — sudden onset with a clear onset time goes down the stroke pathway even with a normal motor exam.",
      "Ascending bilateral leg numbness/weakness with reduced reflexes: Guillain-Barré — check FVC.",
      "Saddle numbness or bladder symptoms: cauda equina pathway."
    ],
    history: `
      ___-year-old male / female, known case of ___ / medically free. Medications: ___. Allergies: NKDA / ___.

      Presented with numbness / tingling of the right / left ___ since ___ (onset sudden / gradual). Last known well: ___.
      Course: persistent / intermittent / resolved after ___.
      Associated: weakness / facial droop / speech or visual change / neck or back pain / headache / none.
      Previous similar episodes: no / yes.

      No saddle numbness, bladder or bowel symptoms, chest pain, palpitations or seizure.
      Risk factors: hypertension / diabetes / dyslipidemia / AF / previous stroke / none.`,
    exam: `
      General: conscious, alert, oriented ×3. GCS 15/15.
      Vitals: HR ___, BP ___/___, RR ___, SpO2 ___%. Capillary glucose ___ mmol/L.
      Neck / spine: ___.
      Chest: equal air entry, no added sounds.
      CVS: S1 + S2, no murmur.
      Abdomen: soft, non-tender.
      CNS:
        Speech normal, face symmetrical, visual fields full, eye movements normal.
        Power: right UL ___/5, left UL ___/5, right LL ___/5, left LL ___/5. No pronator drift.
        Sensation: reduced light touch / pinprick over ___ (dermatomal / nerve territory / hemibody / glove-and-stocking); normal elsewhere.
        Reflexes: ___. Plantars flexor. Coordination and gait normal.
      Extremities: distal pulses palpable, capillary refill < 2 s.`,
    mdm: `
      Sensory symptoms affecting ___, in a ___ distribution.
      Differentials considered: TIA / stroke, cervical radiculopathy, peripheral nerve entrapment, peripheral neuropathy, hypocalcemia / hypomagnesemia, hyperventilation, migraine aura, multiple sclerosis.

      Investigations: glucose ___, electrolytes / calcium / magnesium ___, CBC ___. CT brain: ___ / not indicated.
      Impression: ___.`,
    disposition: `
      Reassessed: symptoms resolved / improving / unchanged. Neurological examination unchanged.

      Discharged home with follow-up: primary care / neurology clinic in ___.
      Return precautions: new weakness, facial droop, speech or vision problems, spreading numbness, difficulty walking, numbness around the back passage or genitals, bladder or bowel problems.
      Patient verbalized understanding.`,
    extras: [
      {
        label: "Declined recommended workup",
        text: `
          Recommended ___ (CT brain / admission / specialist review) to exclude ___. Risks of not proceeding, including missed stroke and permanent disability, explained.
          Capacity assessed — has capacity. Patient declined. Advised to return immediately for any worsening. LAMA documentation completed.`
      }
    ],
    insurance: `
      CT BRAIN (NON-CONTRAST) — JUSTIFICATION
      Acute focal sensory deficit (numbness / paresthesia) of the right / left ___ beginning at ___, in a distribution consistent with a possible central cause.
      CT brain is indicated to exclude intracranial hemorrhage and other acute intracranial pathology and to support stroke pathway decisions; a normal examination does not exclude a cerebrovascular event.`
  },
  {
    id: "dizziness-vertigo",
    title: "Dizziness / Vertigo",
    keywords: "dizziness vertigo bppv vestibular neuritis labyrinthitis cerebellar stroke posterior circulation nystagmus hints dix-hallpike epley",
    pearls: [
      "Sort by timing and triggers: brief positional episodes = BPPV (Dix-Hallpike, Epley); continuous vertigo for hours-days with nystagmus = acute vestibular syndrome (HINTS).",
      "HINTS 'INFARCT': normal head impulse, direction-changing nystagmus or skew deviation = central. HINTS is only valid in continuous vertigo with nystagmus, done by a trained examiner.",
      "Always test gait — inability to walk unaided is central until proven otherwise.",
      "CT misses most posterior fossa strokes; if a central cause is suspected, MRI with DWI (and discussion with neurology) is the test.",
      "'Dizziness' may be presyncope — ECG, orthostatics, Hb."
    ],
    history: `
      ___-year-old male / female, medically free / known case of ___. Medications: ___. Allergies: NKDA / ___.

      Presented with ___ hours / days of dizziness, described as spinning / lightheadedness / imbalance.
      Pattern: brief episodes triggered by head movement or rolling in bed / continuous since onset / on standing.
      Associated: nausea / vomiting / none. Hearing loss / tinnitus / ear fullness: no / yes.

      No headache, neck pain, double vision, slurred speech, facial or limb weakness or numbness, difficulty walking, chest pain, palpitations or syncope.
      Vascular risk factors: ___.`,
    exam: `
      General: conscious, alert, oriented ×3, not in distress. GCS 15/15.
      Vitals: HR ___, BP ___/___, RR ___, SpO2 ___%, T ___ °C. Capillary glucose ___. Orthostatic BP: ___.
      HEENT: tympanic membranes normal. No pallor.
      Neck: supple, no carotid bruit.
      Chest: equal air entry, no added sounds.
      CVS: S1 + S2, regular.
      Abdomen: soft, non-tender.
      CNS:
        Pupils equal and reactive, eye movements full, no diplopia, nystagmus: none / horizontal unidirectional / ___.
        HINTS (if continuous vertigo with nystagmus): head impulse ___, nystagmus ___, test of skew ___.
        Dix-Hallpike: positive right / left / negative.
        Cranial nerves otherwise intact. Power 5/5 all limbs, sensation intact. Finger-nose and heel-shin normal, no dysdiadochokinesia.
        Gait: normal / unsteady but able to walk unaided / unable. Romberg: ___.`,
    mdm: `
      Dizziness, most consistent with BPPV / vestibular neuritis / presyncope / ___.
      Differentials considered: posterior circulation stroke / TIA, cerebellar hemorrhage, vestibular migraine, arrhythmia, anemia, hypoglycemia, dehydration, medication effect.
      No central features: normal gait, no focal neurology, no skew deviation, peripheral pattern of nystagmus.

      Investigations: ECG ___, glucose ___, CBC ___, electrolytes ___. Imaging: ___ / not indicated.
      Treatment: ___ (Epley maneuver / antiemetic / vestibular sedative short course).`,
    disposition: `
      Reassessed: symptoms improved, walking independently.

      Discharged home. Plan: ___. Short course of vestibular sedative only (no more than 3 days). Vestibular rehabilitation exercises explained.
      Follow-up: ENT / primary care / physiotherapy in ___.

      Return precautions: double vision, slurred speech, weakness or numbness, unable to walk, severe headache or neck pain, fainting, chest pain or palpitations, persistent vomiting.
      Patient verbalized understanding.`,
    extras: [
      {
        label: "Dizziness with fever / respiratory illness — workup",
        text: `
          Dizziness in the context of fever / febrile respiratory illness.
          Investigations: CBC ___, CRP ___, influenza / COVID test ___, chest X-ray ___ to assess for significant infection or pneumonia.
          Results: ___.`
      }
    ],
    insurance: `
      CT BRAIN (NON-CONTRAST) — JUSTIFICATION
      Persistent severe dizziness / vertigo with ___ (vomiting / imbalance / vascular risk factors) not improving despite ED treatment.
      CT brain is requested to exclude acute intracranial pathology, including cerebellar hemorrhage or infarction and other posterior fossa lesions, which guides further imaging (MRI) and specialist referral.`
  },
  {
    id: "headache",
    title: "Headache",
    keywords: "headache sah subarachnoid hemorrhage thunderclap meningitis tension cluster giant cell temporal arteritis ct brain ottawa sah rule",
    pearls: [
      "Thunderclap (peak within 1 minute): CT brain. A normal CT within 6 hours of onset, read by an experienced radiologist, effectively excludes SAH in neurologically intact patients; after 6 hours consider LP or CTA.",
      "Ottawa SAH rule (alert patient, new severe atraumatic headache peaking within 1 hour): investigate if age ≥ 40, neck pain/stiffness, witnessed LOC, onset with exertion, thunderclap, or limited neck flexion.",
      "Other red flags: fever/meningism, new headache over 50 (check ESR/CRP for GCA), pregnancy/postpartum (venous sinus thrombosis, pre-eclampsia), immunosuppression, anticoagulation, papilledema, headache waking from sleep, worse lying down.",
      "Carbon monoxide: several household members with headache.",
      "Response to analgesia does not exclude serious pathology."
    ],
    history: `
      ___-year-old male / female, medically free / known case of ___. Medications (anticoagulants): ___. Allergies: NKDA / ___.

      Presented with headache for ___ hours / days, onset sudden (peak within ___ minutes) / gradual.
      Site: frontal / temporal / occipital / diffuse / unilateral. Character: throbbing / pressure / sharp. Severity ___/10.
      Similar to previous headaches: yes / no — first / worst / different.
      Associated: nausea / vomiting / photophobia / phonophobia / aura / none.

      No fever, neck stiffness, rash, confusion, seizure, loss of consciousness, focal weakness or numbness, visual loss, jaw claudication, head injury, or exertional onset.
      Pregnant / postpartum: no / not applicable.`,
    exam: `
      General: conscious, alert, oriented ×3. GCS 15/15.
      Vitals: T ___ °C, HR ___, BP ___/___, RR ___, SpO2 ___%.
      HEENT: pupils equal and reactive. Visual acuity ___. Fundoscopy: no papilledema / not performed. Temporal arteries non-tender. Sinus / dental tenderness: none.
      Neck: no neck stiffness, Kernig's negative.
      Chest: equal air entry, no added sounds.
      CVS: S1 + S2, no murmur.
      Abdomen: soft, non-tender.
      CNS: cranial nerves intact. Power 5/5 all limbs, sensation intact, reflexes symmetrical, plantars flexor. Coordination and gait normal.
      Skin: no rash.`,
    mdm: `
      Acute headache, features most consistent with tension-type / migraine / ___.
      Red flags: none / ___. Ottawa SAH rule: negative / positive.
      Differentials considered: SAH, intracranial hemorrhage, meningitis / encephalitis, venous sinus thrombosis, giant cell arteritis, space-occupying lesion, hypertensive emergency, carbon monoxide.

      Investigations: ___ (CT brain ___ / ESR-CRP ___ / not indicated).
      Treatment: ___.`,
    disposition: `
      Reassessed: headache improved to ___/10. Neurological examination unchanged.

      Discharged home with analgesia ___. Avoid taking painkillers on more than 10 days a month (medication-overuse headache).
      Follow-up: primary care / neurology clinic ___.

      Return precautions: sudden severe headache, worst headache ever, fever with neck stiffness or rash, confusion or drowsiness, seizure, weakness, numbness, speech or vision problems, persistent vomiting.
      Patient verbalized understanding.`,
    extras: [
      {
        label: "CT refused — leaving against medical advice",
        text: `
          CT brain recommended to exclude ___ (intracranial hemorrhage / SAH / mass).
          Capacity assessed — patient has capacity. Risks of declining explained, including missed bleeding, deterioration, permanent disability and death.
          Patient declined CT and chose to leave against medical advice. Advised to return immediately for worsening headache, vomiting, drowsiness, seizure, weakness or confusion. LAMA form signed / declined to sign.`
      }
    ],
    insurance: `
      CT BRAIN (NON-CONTRAST) — JUSTIFICATION
      ___ headache (sudden onset / new onset over age 50 / progressive / not responding to analgesia) with red flag features: ___.
      CT brain is indicated to exclude intracranial hemorrhage, including subarachnoid hemorrhage, mass lesion and other secondary causes; results determine the need for lumbar puncture, CTA or specialist referral.`
  },
  {
    id: "migraine",
    title: "Migraine",
    keywords: "migraine headache unilateral throbbing nausea vomiting photophobia phonophobia aura known migraineur metoclopramide",
    pearls: [
      "Only call it migraine if it matches the patient's usual attacks. A different, sudden or worst-ever headache needs the full headache workup.",
      "Effective ED treatment: IV fluids if dehydrated, an antiemetic (metoclopramide or prochlorperazine), NSAID/paracetamol; avoid opioids.",
      "First aura over 40, aura longer than 60 minutes or motor aura: consider TIA.",
      "Recurrent ED visits or frequent attacks: prophylaxis discussion and neurology referral."
    ],
    history: `
      ___-year-old female / male, known migraine. Medications: ___. Allergies: NKDA / ___.

      Presented with right / left / bilateral throbbing headache since ___, severity ___/10, similar to usual migraine attacks.
      Associated: nausea / vomiting / photophobia / phonophobia / visual aura (lasting ___ min) / none.
      Usual frequency: ___. Treatment taken today: ___, with no / partial relief.

      No sudden onset, fever, neck stiffness, weakness, numbness, speech disturbance, visual loss, seizure or head injury. Not pregnant / postpartum.`,
    exam: `
      General: conscious, alert, oriented ×3, in pain / comfortable. GCS 15/15.
      Vitals: T ___ °C, HR ___, BP ___/___, RR ___, SpO2 ___%.
      HEENT: pupils equal and reactive.
      Neck: no neck stiffness.
      Chest: equal air entry, no added sounds.
      CVS: S1 + S2, no murmur.
      Abdomen: soft, non-tender.
      CNS: cranial nerves intact. Power 5/5 all limbs, sensation intact, plantars flexor, coordination and gait normal.
      Skin: no rash.`,
    mdm: `
      Acute migraine without / with aura, consistent with the patient's usual pattern.
      Red flags assessed and absent.
      Differentials considered: SAH, intracranial hemorrhage, meningitis, venous sinus thrombosis, medication-overuse headache.
      Treatment: ___ (IV fluids / metoclopramide ___ / ketorolac ___ / paracetamol ___).`,
    disposition: `
      Reassessed: headache improved to ___/10, nausea settled, neurological examination unchanged.

      Discharged home. Plan: ___. Rest in a dark quiet room; limit acute treatment to no more than 2–3 days a week.
      Follow-up: primary care / neurology for prophylaxis if attacks are frequent.

      Return precautions: sudden severe or different headache, fever or neck stiffness, weakness, numbness, speech or vision problems, confusion, seizure, persistent vomiting.
      Patient verbalized understanding.`
  }
]);
