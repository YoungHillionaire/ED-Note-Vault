EDNV.add("Medicolegal", [
  {
    id: "refusal-lama",
    title: "Refusal of Care / Leaving Against Medical Advice (General)",
    keywords: "refusal refused declined lama ama dama against medical advice capacity consent discharge against advice leaving",
    pearls: [
      "Capacity is decision-specific: the patient must understand, retain, weigh the information and communicate a decision. Document each element.",
      "Name the specific diagnosis you are worried about and the specific risks (including death or disability if true) — 'risks explained' is not enough.",
      "Offer the best alternative care the patient will accept (oral treatment, partial workup, early review) and make return easy.",
      "If capacity is lacking, act in the patient's best interests and involve family and seniors.",
      "A refusal to sign the LAMA form does not invalidate the documentation — note it and get a witness."
    ],
    mdm: `
      REFUSAL OF RECOMMENDED CARE / LEAVING AGAINST MEDICAL ADVICE
      Recommended: ___ (investigation / treatment / admission / transfer) because of concern for ___.

      Risks of refusing explained in clear language, including ___ (missed diagnosis, deterioration, permanent disability, death).
      Benefits of the recommended care and the alternatives explained: ___.

      Capacity: patient alert and oriented, understands the information, retains it, weighs the risks and benefits and communicates a clear decision. Not intoxicated / no distracting condition. Patient has capacity for this decision.

      Patient declined ___. Reason given: ___.
      Alternatives accepted: ___ / none.
      Family involved: ___ / patient declined.
      Patient was told they are welcome to return at any time and was given return precautions: ___.

      LAMA form signed / patient declined to sign. Witness: ___. Discussed with senior Dr. ___ / not required.`
  },
  {
    id: "epigastric-refusal-ecg",
    title: "Epigastric Pain — Refusal of ECG / Troponin",
    keywords: "epigastric pain upper abdominal pain atypical acs acute coronary syndrome ecg ekg cardiac enzymes troponin refusal declined refused dyslipidemia hypertension",
    pearls: [
      "Diabetics, women and older patients often present with ACS as epigastric pain.",
      "If the patient refuses troponin but accepts an ECG, take it — partial workup is better than none.",
      "Give explicit chest-pain return advice and tell them to call an ambulance rather than drive."
    ],
    mdm: `
      In view of the patient's age, cardiac risk factors (___) and epigastric pain, the possibility of an atypical presentation of acute coronary syndrome was explained.
      ECG and cardiac troponin were recommended to exclude a heart attack. Risks of declining explained, including a missed heart attack, dangerous heart rhythm and death.

      Capacity: understands, retains and weighs the information and communicates a decision — has capacity.
      Patient declined ECG / troponin. Reason: ___. Accepted: ___ / nothing further.
      Patient stated they would return for the tests if the pain persists or recurs.

      Return precautions: chest pain or pressure, pain spreading to the arm, jaw or back, shortness of breath, sweating, palpitations or fainting — call an ambulance.
      LAMA / refusal form signed / declined to sign.`
  },
  {
    id: "ct-pregnancy-screening",
    title: "Pregnancy Status Before CT — Women of Reproductive Age",
    keywords: "female ct pregnancy radiation beta hcg bhcg pregnancy test before ct imaging consent women of childbearing age lmp",
    pearls: [
      "Default: urine or serum β-hCG before CT of the abdomen/pelvis in any woman of reproductive age. Self-report is unreliable, and the test takes minutes.",
      "Acceptable exceptions per local policy: documented hysterectomy or bilateral oophorectomy, postmenopausal, or a life-threatening emergency where delay is harmful (document it).",
      "Head, neck and limb CTs deliver very low fetal dose; abdominal/pelvic CT is where the test matters most.",
      "If pregnant, discuss with radiology — ultrasound or MRI may answer the question."
    ],
    history: `
      LMP: ___ (regular / irregular cycle). Contraception: ___. Sexually active: yes / no.
      Hysterectomy / bilateral oophorectomy / postmenopausal: no / yes.
      Possibility of pregnancy discussed with the patient.`,
    mdm: `
      CT ___ is clinically indicated for ___.
      Pregnancy status confirmed before imaging: urine / serum β-hCG negative at ___.
      Fetal radiation risk explained. Patient agreed to proceed with CT.`,
    extras: [
      {
        label: "Pregnancy test declined or not possible",
        text: `
          Pregnancy test recommended before CT and its purpose explained (to avoid radiation exposure to an unrecognized pregnancy).
          Patient declined / test not possible because: ___. Patient states she is certain she is not pregnant (LMP ___).
          Risks of fetal radiation exposure in the event of an unrecognized pregnancy explained. Patient has capacity, understands and accepts the risk, and requests to proceed with CT.
          Discussed with radiology Dr. ___ / not required.`
      },
      {
        label: "Emergency CT without pregnancy test",
        text: `
          Life-threatening presentation (___); delaying CT for a pregnancy test would risk harm. CT performed before β-hCG result; β-hCG sent at ___, result ___.`
      }
    ]
  },
  {
    id: "head-injury-external-ct",
    title: "Head Injury — External CT Request / GP Referral",
    keywords: "head injury ct head external gp referral outside ct medicolegal documentation neurosurgical smc transfer",
    pearls: [
      "A normal CT does not end the assessment in a symptomatic head injury — persistent vomiting, worsening headache, confusion or anticoagulation need clinical review and observation.",
      "Document who you spoke to, when, and exactly what was advised."
    ],
    mdm: `
      Before the patient arrived, I was contacted by Dr. ___ from ___, who had assessed the patient and requested a CT head. Dr. ___ advised that the patient would attend the ED after the CT scan.

      I explained to Dr. ___ that, regardless of the CT result, a patient who remains symptomatic after a head injury needs clinical reassessment and, depending on the findings, neurosurgical evaluation. Neurosurgical services are not available at this facility; if neurosurgical assessment is needed, referral / transfer to SMC is required.
      Dr. ___ confirmed that this is the approach followed at their facility.

      The patient was informed that a normal CT head does not exclude the need for further assessment, particularly with ongoing symptoms, and that neurosurgical assessment, if needed, would be at SMC.
      CT head report and images (CD) handed to the patient. Referral letter provided.
      The patient was advised to attend SMC for further assessment in view of ongoing symptoms and the lack of on-site neurosurgical services.`
  }
]);
