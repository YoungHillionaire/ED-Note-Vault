EDNV.add("GI", [
  {
    id: "gastroenteritis",
    title: "Acute Gastroenteritis",
    keywords: "gastroenteritis age diarrhea vomiting dehydration watery stools food poisoning ors",
    pearls: [
      "'Gastroenteritis' with vomiting but no diarrhea is a trap — think appendicitis, DKA, obstruction, MI, pregnancy and raised intracranial pressure.",
      "Bloody diarrhea, high fever, recent antibiotics (C. difficile), immunosuppression or age > 65: stool studies and a lower threshold for bloods and admission.",
      "Check glucose in diabetics and hold SGLT2 inhibitors/metformin during dehydration (euglycemic DKA, AKI).",
      "Antimotility agents are avoided in bloody diarrhea or fever."
    ],
    history: `
      ___-year-old male / female, medically free / known case of ___. Medications: ___. Allergies: NKDA / ___.

      Presented with ___ days of watery diarrhea (___ episodes/day) and vomiting (___ episodes/day), associated with crampy abdominal pain.
      Fever: no / yes. Blood in stool: no. Bilious or bloody vomiting: no.
      Possible food source / sick contacts: ___. Recent travel: no / yes. Recent antibiotics or hospital stay: no / yes.
      Urine output: normal / reduced. Tolerating oral fluids: yes / partially / no.

      No severe or localized abdominal pain, chest pain, urinary symptoms or headache.`,
    exam: `
      General: conscious, alert, oriented ×3, not in distress. GCS 15/15.
      Vitals: T ___ °C, HR ___, BP ___/___, RR ___, SpO2 ___%. Capillary glucose ___ mmol/L.
      HEENT: mucous membranes moist / dry, eyes not sunken, no icterus.
      Neck: supple.
      Chest: equal air entry, no added sounds.
      CVS: S1 + S2, no murmur. Capillary refill < 2 s.
      Abdomen: soft, mild diffuse tenderness / non-tender, no guarding or rebound, no localized RIF tenderness, bowel sounds active.
      CNS: no focal deficit, no neck stiffness.
      Skin: normal turgor, no rash.`,
    mdm: `
      Acute gastroenteritis, likely viral, with no / mild / moderate dehydration.
      Differentials considered: appendicitis, bowel obstruction, pancreatitis, biliary disease, inflammatory bowel disease, C. difficile, DKA.
      No features of surgical abdomen or sepsis.
      Investigations: ___ / not required.
      Treatment: oral rehydration / IV fluids ___, antiemetic ___.`,
    disposition: `
      Reassessed: vomiting settled, tolerating oral fluids, abdomen soft and non-tender. Vitals: HR ___, BP ___/___.

      Discharged home in stable condition.
      Advice: oral rehydration solution, small frequent sips, regular diet as tolerated, hand hygiene. Antiemetic: ___.

      Return precautions: unable to keep fluids down, blood in stool or vomit, severe or localized abdominal pain, very little urine, dizziness or fainting, high fever, or symptoms beyond 7 days.
      Patient verbalized understanding.`
  },
  {
    id: "abdominal-pain",
    title: "Abdominal Pain — General",
    keywords: "abdominal pain abdomen appendicitis cholecystitis biliary pancreatitis bowel obstruction diverticulitis aaa mesenteric ischemia",
    pearls: [
      "Pain out of proportion to examination: mesenteric ischemia (especially AF, elderly) — lactate is normal early.",
      "Age > 50 with abdominal, flank or back pain: bedside ultrasound for AAA.",
      "All women of reproductive age: pregnancy test.",
      "Upper abdominal pain: ECG — inferior MI presents here.",
      "Elderly, diabetic and immunosuppressed patients can have a surgical abdomen with minimal signs; analgesia does not mask peritonism and should not be withheld.",
      "'Non-specific abdominal pain' discharges need a clear review plan — early appendicitis evolves."
    ],
    history: `
      ___-year-old male / female, medically free / known case of ___. Medications: ___. Allergies: NKDA / ___.

      Presented with ___ hours / days of abdominal pain, onset sudden / gradual, located in the ___, radiating to ___. Character: colicky / constant / sharp. Severity ___/10.
      Associated: nausea / vomiting / diarrhea / constipation / fever / anorexia / none.
      Last bowel movement: ___. Passing flatus: yes / no.
      LMP: ___ / not applicable. Previous abdominal surgery: none / ___.

      No hematemesis, melena, rectal bleeding, jaundice, urinary symptoms, chest pain or shortness of breath.`,
    exam: `
      General: conscious, alert, oriented ×3, comfortable / in pain. GCS 15/15.
      Vitals: T ___ °C, HR ___, BP ___/___, RR ___, SpO2 ___%.
      HEENT: no pallor, no icterus, mucous membranes moist.
      Chest: equal air entry, no added sounds.
      CVS: S1 + S2, no murmur.
      Abdomen: not distended, soft, tender in the ___, no guarding or rebound, Murphy's sign negative, no RIF tenderness, no pulsatile mass, no hernias, bowel sounds present.
      CNS: no focal deficit.
      Extremities: femoral and distal pulses palpable and equal.
      Skin: no rash, no jaundice.`,
    mdm: `
      Acute abdominal pain, ___ region.
      Differentials considered: appendicitis, biliary colic / cholecystitis, pancreatitis, bowel obstruction, diverticulitis, renal colic, AAA, mesenteric ischemia, gynecological causes, ACS.

      Investigations: CBC ___, CRP ___, LFT ___, lipase ___, renal function ___, urinalysis ___, β-hCG ___, ECG ___, imaging ___.
      No peritonism. No evidence of surgical pathology on current assessment.
      Impression: ___.`,
    disposition: `
      Reassessed after analgesia: pain ___/10, abdomen soft, no peritonism. Tolerating oral intake.

      Discharged home with analgesia: ___.
      Review: return to ED / primary care for reassessment in 12–24 hours if pain is not settling.

      Return precautions: worsening or constant pain, pain moving to the right lower abdomen, persistent vomiting, fever, blood in vomit or stool, swollen abdomen, unable to pass stool or gas, fainting.
      Patient verbalized understanding.`
  },
  {
    id: "epigastric-pain",
    title: "Epigastric / Upper Abdominal Pain",
    keywords: "epigastric pain upper abdominal pain dyspepsia gastritis peptic ulcer gerd biliary pancreatitis acs mimic",
    pearls: [
      "Epigastric pain gets an ECG, and troponin if there are cardiac risk factors or the pain is atypical for dyspepsia.",
      "Check lipase; consider biliary ultrasound for RUQ or post-prandial pain.",
      "Alarm features (age > 55 with new dyspepsia, weight loss, dysphagia, persistent vomiting, GI bleeding, anemia) need endoscopy referral.",
      "If the patient refuses ECG/troponin, use the Medicolegal refusal template."
    ],
    history: `
      ___-year-old male / female, medically free / known case of ___. Medications (NSAIDs / aspirin / anticoagulants): ___. Allergies: NKDA / ___.
      Cardiac risk factors: hypertension / diabetes / dyslipidemia / smoking / none.

      Presented with ___ days of epigastric pain, burning / gnawing / pressure-like, severity ___/10.
      Related to meals: worse / better with food / unrelated. Radiation: none / back / chest.
      Associated: nausea / vomiting / reflux / bloating / none.

      No exertional component, shortness of breath, sweating, hematemesis, melena, weight loss, dysphagia or jaundice. Alcohol intake: ___.`,
    exam: `
      General: conscious, alert, oriented ×3, not in distress. GCS 15/15.
      Vitals: T ___ °C, HR ___, BP ___/___, RR ___, SpO2 ___%.
      HEENT: no pallor, no icterus.
      Chest: equal air entry, no added sounds.
      CVS: S1 + S2, no murmur.
      Abdomen: soft, mild epigastric tenderness, no guarding or rebound, Murphy's sign negative, no masses, bowel sounds present.
      CNS: no focal deficit.
      Skin: no jaundice.`,
    mdm: `
      Epigastric pain, most likely gastritis / dyspepsia / GERD.
      Differentials considered: ACS, peptic ulcer disease, biliary colic, pancreatitis, aortic pathology.

      ECG: ___ — no ischemic changes. Troponin: ___ / not indicated.
      Lipase ___, LFT ___, CBC ___.
      No features of perforation, GI bleeding or pancreatitis.`,
    disposition: `
      Reassessed after treatment: pain improved to ___/10, abdomen soft.

      Discharged home. Plan: PPI ___ for ___ weeks, avoid NSAIDs, alcohol and late heavy meals.
      Follow-up with primary care in 2–4 weeks; H. pylori testing via primary care.

      Return precautions: chest pain, pain on exertion, shortness of breath, sweating, vomiting blood, black stools, severe or worsening pain, fainting.
      Patient verbalized understanding.`
  },
  {
    id: "pancreatitis",
    title: "Acute Pancreatitis",
    keywords: "acute pancreatitis epigastric pain radiating to back lipase amylase gallstones alcohol hypertriglyceridemia bisap ercp admission",
    pearls: [
      "Diagnosis needs 2 of 3: typical pain, lipase ≥ 3× the upper limit, imaging findings. The lipase level does not predict severity.",
      "Epigastric pain still gets an ECG. Free air, AAA, mesenteric ischemia, DKA and ectopic pregnancy can all mimic pancreatitis or raise lipase.",
      "Find the cause: biliary ultrasound, alcohol history, triglycerides, calcium, medications, recent ERCP.",
      "BISAP, 1 point each: BUN > 25 mg/dL (urea > 8.9 mmol/L), impaired mental status, SIRS ≥ 2, age > 60, pleural effusion. A score ≥ 3 carries higher mortality — consider HDU/ICU.",
      "Fluids: moderate, goal-directed crystalloid with frequent reassessment. Aggressive fluids cause overload without improving outcome.",
      "Early CT is for an unclear diagnosis or deterioration; necrosis may not show in the first 72 hours.",
      "No prophylactic antibiotics. Fever with jaundice or cholestatic LFTs: think cholangitis — antibiotics and urgent ERCP discussion.",
      "If the patient refuses admission, use the Medicolegal pancreatitis refusal template."
    ],
    history: `
      ___-year-old male / female, medically free / known case of ___. Medications: ___. Allergies: NKDA / ___.

      Presented with ___ hours / days of epigastric / upper abdominal pain, onset sudden / gradual, constant, radiating to the back: yes / no. Severity ___/10.
      Associated: nausea / vomiting (___ episodes) / fever / anorexia / none. Tolerating oral intake: yes / partially / no.
      Risk factors: gallstones / alcohol (___) / hypertriglyceridemia / recent ERCP / new medication ___ / previous pancreatitis / none.
      LMP: ___ / not applicable.

      No chest pain, shortness of breath, jaundice, dark urine, hematemesis, melena or abdominal trauma.`,
    exam: `
      General: conscious, alert, oriented ×3, in pain / comfortable. GCS 15/15.
      Vitals: T ___ °C, HR ___, BP ___/___, RR ___, SpO2 ___% on room air. Capillary glucose ___ mmol/L.
      HEENT: no pallor, no icterus, mucous membranes moist / dry.
      Neck: supple.
      Chest: equal air entry, no basal crackles or signs of effusion.
      CVS: S1 + S2, no murmur. Capillary refill < 2 s.
      Abdomen: not distended, soft, epigastric tenderness, no guarding or rebound, Murphy's sign negative, no pulsatile mass, bowel sounds present.
      CNS: no focal deficit.
      Extremities: no edema, distal pulses palpable and equal.
      Skin: no jaundice, no flank or periumbilical bruising.`,
    mdm: `
      Acute pancreatitis, based on: typical pain / lipase ≥ 3× upper limit / imaging findings.
      Likely cause: gallstones / alcohol / hypertriglyceridemia / medication / not yet identified.
      Differentials considered: ACS, perforated peptic ulcer, cholecystitis / cholangitis, AAA, mesenteric ischemia, bowel obstruction, DKA, ectopic pregnancy.

      Investigations: lipase ___ (upper limit ___), CBC ___, hematocrit ___, urea ___, creatinine ___, LFT ___, bilirubin ___, calcium ___, triglycerides ___, glucose ___, CRP ___, lactate / VBG ___, β-hCG ___.
      ECG: ___. Troponin: ___ / not indicated.
      Biliary ultrasound: ___. CXR: ___. CT: ___ / not indicated.

      Severity: BISAP ___/5. Organ failure: none / respiratory / cardiovascular / renal.
      Treatment: IV crystalloid ___, analgesia ___, antiemetic ___. Oral intake as tolerated / NPO because ___.
      Antibiotics: not indicated / ___ for ___.`,
    disposition: `
      Reassessed at ___: pain ___/10, HR ___, BP ___/___, SpO2 ___%, urine output ___.

      Diagnosis and need for admission for IV hydration, monitoring and further management explained to the patient / family, who agreed.
      Discussed with Dr. ___ (surgery / gastroenterology / ICU) at ___.
      Admitted to ward / HDU / ICU in stable / guarded condition.`
  },
  {
    id: "anal-fissure",
    title: "Anal Fissure",
    keywords: "anal fissure constipation rectal pain hard stools perianal pain bright red blood hemorrhoids",
    pearls: [
      "Diagnosis is by gentle inspection with buttock separation. Avoid digital rectal exam and proctoscopy in an acute painful fissure.",
      "Typical site is posterior midline (anterior in some women). Lateral or multiple fissures: consider Crohn's disease, HIV/STI, TB or malignancy and refer.",
      "Exclude perianal abscess: constant throbbing pain, swelling, fluctuance or fever — needs drainage.",
      "First line is stool softeners, fiber, fluids, sitz baths and topical anesthetic; topical GTN or diltiazem per local practice (GTN causes headache)."
    ],
    history: `
      ___-year-old male / female, medically free / known case of ___. Allergies: NKDA / ___.

      Presented with ___ days of sharp anal pain during and after defecation, associated with constipation and hard stools.
      Bright red blood on the tissue paper: yes / no.

      No fever, perianal swelling or discharge, change in bowel habit, weight loss, abdominal pain or vomiting.`,
    exam: `
      Alert and oriented, not in distress. GCS 15/15. Afebrile, vitals stable.

      Abdomen: soft, non-tender, not distended.
      Perianal inspection (chaperone ___ present): linear fissure at the posterior / anterior midline (___ o'clock position). No sentinel tag / sentinel tag present. No swelling, fluctuance, external hemorrhoids or discharge.
      Digital rectal examination deferred due to pain.`,
    mdm: `
      Acute anal fissure secondary to constipation.
      Differentials considered: hemorrhoids, perianal abscess, fistula, inflammatory bowel disease, anorectal malignancy.
      No features of abscess or atypical fissure.`,
    disposition: `
      Discharged home.
      Plan: stool softener ___, high-fiber diet, 2 liters of fluid daily, warm sitz baths twice daily and after bowel movements, topical ___.

      Return precautions: severe or worsening pain, swelling or discharge around the anus, fever, heavy bleeding.
      Follow-up with primary care in 2 weeks; general / colorectal surgery referral if not healing in 6–8 weeks.
      Patient verbalized understanding.`
  }
]);
