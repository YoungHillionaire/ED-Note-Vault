EDNV.add("Trauma & Wounds", [
  {
    id: "trauma-survey",
    title: "Trauma Assessment — Primary and Secondary Survey",
    keywords: "trauma primary survey secondary survey atls xabcde head to toe mvc rta fall efast fast canadian ct head c-spine",
    pearls: [
      "Mechanism matters: high-speed collision, ejection, death in the same vehicle, pedestrian struck, fall > 3 m (or > 5 stairs) — treat as major trauma even if the patient looks well.",
      "Elderly and anticoagulated patients: low threshold for CT head (and C-spine) after minor falls.",
      "Use Canadian CT Head and Canadian C-spine rules and document them.",
      "Repeat the primary survey after every intervention and before transfer; a 'normal' eFAST does not exclude intra-abdominal injury.",
      "Tertiary survey within 24 hours catches the missed fractures."
    ],
    history: `
      ___-year-old male / female, medically free / known case of ___. Medications (anticoagulants / antiplatelets): ___. Allergies: NKDA / ___. Last meal: ___. Tetanus: up to date / unknown.

      Mechanism: ___ (MVC — driver / passenger / pedestrian, speed ___, seatbelt / airbag / ejection; fall from ___ m; assault; ___) at ___.
      Loss of consciousness: no / yes ___. Amnesia: no / yes. Vomiting: no / yes.
      Complaints: ___.`,
    exam: `
      PRIMARY SURVEY (xABCDE)
      x — No catastrophic external hemorrhage.
      A — Airway patent, talking in full sentences, no stridor. Cervical spine immobilized / not indicated.
      B — RR ___, SpO2 ___% on ___. Trachea central. Equal chest expansion and air entry, no added sounds, no chest wall tenderness, crepitus or flail segment.
      C — HR ___, BP ___/___. Capillary refill < 2 s. No external bleeding. Abdomen soft. Pelvis: no tenderness or instability / pelvic binder applied. Long bones intact. eFAST: ___.
      D — GCS ___/15 (E_ V_ M_). Pupils equal and reactive, ___ mm. Moving all four limbs. Glucose ___ mmol/L.
      E — Fully exposed and log-rolled. No wounds, bruising or deformity. T ___ °C. Kept warm.

      SECONDARY SURVEY
      Head / face: no scalp hematoma or laceration, no step, no raccoon eyes or Battle's sign, no CSF rhinorrhea / otorrhea, no facial instability, no dental injury.
      Neck: no midline tenderness, no step. Trachea central, no surgical emphysema.
      Chest: no tenderness, bruising or seatbelt sign. Heart sounds normal.
      Abdomen: soft, non-tender, no distension, no seatbelt sign.
      Pelvis: no tenderness. Perineum: no bruising, no blood at the urethral meatus.
      Spine (log roll): no midline tenderness or step.
      Limbs: no deformity, swelling or wounds; distal pulses, sensation and movement intact.
      Neuro: no focal deficit.`,
    mdm: `
      ___ trauma following ___. Injuries identified: none / ___.
      Canadian CT Head rule: ___. Canadian C-spine rule: ___.
      Investigations: ___ (bloods / group and screen / X-rays / CT ___ / eFAST ___).
      Results: ___.
      Impression: ___.`,
    disposition: `
      Repeat primary survey: unchanged, hemodynamically stable. GCS 15/15.

      Plan: discharge / observation / admission under ___ / transfer to ___ for ___.
      If discharged: head injury and wound advice given, responsible adult at home for 24 hours (if head injury).

      Return precautions: worsening pain, vomiting, drowsiness, confusion, severe headache, weakness or numbness, shortness of breath, abdominal pain, blood in urine.
      Patient verbalized understanding.`
  },
  {
    id: "laceration-repair",
    title: "Laceration Repair — Hand / Finger / Other",
    keywords: "wound laceration suturing suture repair hand thumb finger palm cut closure local anesthesia digital block irrigation tetanus tendon nerve glue steri-strips",
    pearls: [
      "Test each finger's FDP (isolated DIP flexion) and FDS (PIP flexion with other fingers held) separately, plus extension against resistance — partial tendon cuts still move.",
      "Two-point discrimination on both sides of the finger before anesthesia; altered sensation = digital nerve injury → hand surgery.",
      "X-ray for glass, high-velocity or crush mechanisms. Wounds over the MCP joint from a punch are human bites until proven otherwise — don't close, give antibiotics, refer.",
      "Explore to the base in a bloodless field (finger tourniquet for limited time). Copious irrigation matters more than the solution.",
      "Suture removal: face 3–5 days, scalp 7–10, trunk and arms 7–10, hand 7–10 (10–14 over joints), legs and feet 10–14."
    ],
    history: `
      ___-year-old male / female, medically free / known case of ___. Medications (anticoagulants): ___. Allergies: NKDA / ___. Diabetes / immunosuppression: no / yes.
      Hand dominance: right / left. Occupation: ___. Tetanus: up to date / not up to date / unknown.

      Presented with a laceration to the right / left ___ at ___ caused by ___ (knife / glass / metal / ___). Clean / contaminated. Possible foreign body: no / yes.
      Bleeding: controlled.
      No numbness, tingling or weakness of the affected digits.`,
    exam: `
      Alert and oriented, not in distress. Vitals stable.

      Wound: ___ cm laceration over the ___, ___ deep, clean / irregular edges, no visible foreign body, no active bleeding.
      Before anesthesia: capillary refill < 2 s; two-point discrimination normal on radial and ulnar sides of the digit; FDP and FDS intact against resistance; extensor function intact; full range of movement.
      Exploration (after anesthesia, bloodless field): base of the wound seen; no tendon, nerve, vessel or joint involvement; no foreign body.`,
    mdm: `
      Simple laceration of the right / left ___, without tendon, nerve, vascular or joint involvement, suitable for primary closure in the ED.
      X-ray: ___ / not indicated.
      Procedure, risks (pain, bleeding, infection, scarring, dehiscence, missed foreign body or tendon/nerve injury) and alternatives explained; verbal consent obtained.`,
    procedure: `
      WOUND REPAIR
      Local anesthesia: lidocaine 1% / 2% ___ mL (plain / with adrenaline), local infiltration / digital block.
      Wound irrigated with ___ mL of normal saline and explored as above.
      Closed with ___ interrupted ___ (material) ___ (size) sutures / tissue adhesive / adhesive strips.
      Hemostasis achieved. Sterile dressing applied.
      Post-procedure: distal capillary refill < 2 s, sensation and movement unchanged. Tolerated well, no complications.
      Tetanus: not required / booster given / immunoglobulin given.`,
    disposition: `
      Discharged home.
      Wound care: keep clean and dry for 48 hours, then gentle washing. Elevate the hand. Analgesia: ___. Antibiotics: not indicated / ___.
      Wound check in 48 hours if contaminated. Suture removal in ___ days at the primary care / dressing clinic.

      Return precautions: increasing pain, redness, swelling, pus, red streaks, fever, wound opening, numbness or difficulty moving the finger.
      Patient verbalized understanding.`,
    extras: [
      {
        label: "Deep structure injury — referral",
        text: `
          Exploration shows / examination suggests ___ (tendon / digital nerve / vascular / joint / open fracture) involvement.
          Wound irrigated and dressed, splinted in ___. Antibiotics ___. Tetanus ___.
          Discussed with hand / plastic / orthopedic surgery Dr. ___ at ___. Plan: ___.`
      }
    ],
    insurance: `
      WOUND REPAIR — JUSTIFICATION
      ___ cm laceration of the right / left ___ (gaping / bleeding / over a functional area) sustained ___.
      Assessment of tendon, nerve and vascular function, irrigation, exploration and primary closure are required to restore function, achieve hemostasis and reduce infection and scarring.`
  },
  {
    id: "extremity-injury",
    title: "Extremity Injury / Sprain / Suspected Fracture",
    keywords: "extremity injury limb sprain strain fracture fall twisting ankle foot knee hand wrist elbow shoulder finger toe swelling x-ray ottawa ankle knee rule scaphoid",
    pearls: [
      "Use the Ottawa ankle/foot and knee rules and document them — they safely avoid unnecessary X-rays.",
      "Snuffbox, scaphoid tubercle or thumb axial-load tenderness with normal X-ray: thumb spica splint and fracture clinic review (occult scaphoid fracture).",
      "Pain out of proportion, pain on passive stretch, tense compartment: compartment syndrome — pulses are present until late.",
      "Examine the joint above and below; in children, beware the non-accidental injury pattern; in the elderly, ask why they fell.",
      "Ankle 'sprain' with proximal fibular tenderness: Maisonneuve injury."
    ],
    history: `
      ___-year-old male / female, medically free / known case of ___. Allergies: NKDA / ___. Hand dominance (upper limb): right / left.

      Presented ___ hours / days after ___ (fall / twisting injury / direct blow / sports injury) to the right / left ___.
      Pain over ___, with swelling / bruising. Able / unable to weight-bear (4 steps) immediately and in the ED.

      No head injury, neck or back pain, other injuries, numbness or weakness. No previous injury to this joint.
      Mechanism suggests the fall was mechanical (trip) — no dizziness, chest pain or loss of consciousness beforehand.`,
    exam: `
      Alert and oriented, not in distress. GCS 15/15. Vitals stable.

      Right / left ___: swelling / bruising over ___. Tenderness over ___. No bony deformity. Skin intact.
      Range of movement: full / limited by pain. Joint stable / ___.
      Ottawa rule: ___ (positive / negative).
      Joint above and below: non-tender, full range of movement.
      Distal neurovascular status: pulses palpable, capillary refill < 2 s, sensation and motor function intact. Compartments soft.`,
    mdm: `
      Acute right / left ___ injury.
      Differentials: sprain / strain, contusion, fracture, dislocation, ligament or tendon rupture.
      X-ray ___: no fracture or dislocation / ___.
      No neurovascular compromise or compartment syndrome.`,
    disposition: `
      Impression: soft-tissue injury / sprain / contusion of the right / left ___.

      Discharged home with ___ (splint / ankle support / sling / buddy strapping) and analgesia ___.
      Advice: relative rest, ice 15–20 min several times a day, compression, elevation; weight-bear as tolerated / with crutches.
      Follow-up: orthopedic / physiotherapy clinic in ___ days — ligament and tendon injuries are not visible on X-ray.

      Return precautions: increasing pain or swelling, numbness, tingling, cold or pale fingers/toes, tight cast or splint, inability to move the limb.
      Patient verbalized understanding.`,
    extras: [
      {
        label: "Fracture identified — orthopedic plan",
        text: `
          X-ray: ___ fracture of the ___ (displaced / undisplaced, closed / open).
          Neurovascular status intact. Immobilized in ___. Analgesia ___.
          Discussed with orthopedics Dr. ___ at ___. Plan: fracture clinic on ___ / admission / reduction ___.`
      }
    ],
    insurance: `
      X-RAY — JUSTIFICATION
      Acute injury to the right / left ___ after ___ with bony tenderness over ___, swelling and inability to weight-bear / reduced range of movement; meets Ottawa criteria for imaging (where applicable).
      Radiographs are indicated to exclude fracture or dislocation and to guide immobilization and orthopedic follow-up.`
  },
  {
    id: "foot-foreign-body",
    title: "Foot / Sole Puncture Wound or Foreign Body",
    keywords: "foot sole foreign body fb thorn nail glass stone puncture wound stepped on object shoe retained foreign body pseudomonas",
    pearls: [
      "Glass and metal are visible on X-ray (glass > 2 mm); wood, thorns and plastic usually aren't — ultrasound if suspicion persists.",
      "Nail through a rubber-soled shoe: risk of Pseudomonas cellulitis/osteomyelitis — return early for pain after day 3–5.",
      "Do not close puncture wounds. Diabetic or immunosuppressed patients need closer follow-up.",
      "Tetanus status for every puncture wound."
    ],
    history: `
      ___-year-old male / female, medically free / known case of ___ (diabetes: no / yes). Allergies: NKDA / ___. Tetanus: up to date / not up to date / unknown.

      Presented ___ hours after stepping on ___ (nail / glass / thorn / ___) with the right / left foot, barefoot / through a shoe.
      Object removed by the patient / still embedded / unsure if any remains.
      Pain on walking: yes / no.

      No numbness, fever, redness or discharge.`,
    exam: `
      Alert and oriented, not in distress. Vitals stable.

      Right / left sole: puncture wound / no visible wound at ___. No visible or palpable foreign body. No surrounding erythema, swelling or discharge. Mild / no point tenderness.
      Full movement of toes and ankle. Distal pulses palpable, sensation intact.`,
    mdm: `
      Puncture wound to the right / left sole with ___ (no evidence of / suspected) retained foreign body.
      X-ray: no radiopaque foreign body / ___. Ultrasound: ___ / not indicated.
      No signs of infection or deep structure involvement.`,
    procedure: `
      WOUND CARE / FOREIGN BODY REMOVAL
      Local anesthesia ___ mL lidocaine ___. Wound explored / irrigated with ___ mL normal saline.
      Foreign body (___) removed intact / none found. Wound left open, dressing applied.
      Tolerated well, no complications.`,
    disposition: `
      Tetanus: not required / booster given / immunoglobulin given.
      Discharged home. Keep the wound clean, change the dressing daily, limit weight-bearing for 1–2 days. Antibiotics: not indicated / ___.
      Wound review in 48–72 hours if pain persists.

      Return precautions: increasing pain, redness, swelling, pus, fever, pain worsening after a few days, or feeling that something is still in the foot.
      Patient verbalized understanding.`
  },
  {
    id: "hand-foreign-body",
    title: "Finger / Hand Retained Foreign Body",
    keywords: "finger hand retained foreign body fb embedded splinter thorn fish spine fish hook wood metal glass puncture wound",
    pearls: [
      "Wood and organic material (thorns, fish spines) are usually invisible on X-ray — ultrasound helps localize them.",
      "Foreign bodies near the flexor sheath, joints or neurovascular bundles, or with signs of flexor tenosynovitis (Kanavel signs), go to hand surgery.",
      "Fish hooks: advance-and-cut or string-yank techniques beat blind pulling.",
      "Marine injuries (fish spines) carry Vibrio and Mycobacterium marinum risk — lower threshold for antibiotics and follow-up.",
      "Limit ED attempts (time-box ~20–30 min); repeated blind digging causes more damage than the foreign body."
    ],
    history: `
      ___-year-old male / female, medically free / known case of ___. Allergies: NKDA / ___. Hand dominance: right / left. Tetanus: up to date / not up to date / unknown.

      Presented ___ hours / days after a ___ (splinter / thorn / fish spine / fish hook / glass / metal) entered the right / left ___ finger / palm while ___.
      Removal attempted at home / elsewhere: no / yes, unsuccessful.
      Pain / swelling / redness / reduced movement: ___.

      No fever, numbness or weakness.`,
    exam: `
      Alert and oriented, not in distress. Vitals stable.

      Right / left ___: puncture wound / punctum over the ___ phalanx / palm. Foreign body visible / palpable / not visible. Surrounding erythema ___, swelling ___, tenderness ___. No pus.
      No fusiform finger swelling, flexed posture, tenderness along the flexor sheath or pain on passive extension.
      Flexor (FDP / FDS) and extensor function intact. Capillary refill < 2 s, sensation intact on both sides of the digit.`,
    mdm: `
      Retained foreign body (___) in the right / left ___.
      X-ray: ___ (radiopaque foreign body ___ mm at ___ / none seen — does not exclude radiolucent material). Ultrasound: ___.
      No features of flexor tenosynovitis, joint or neurovascular involvement.`,
    procedure: `
      FOREIGN BODY REMOVAL
      Verbal consent obtained. Digital block / local infiltration with lidocaine ___ mL.
      ___ (incision over the foreign body / extraction with forceps / advance-and-cut technique for hook).
      Foreign body removed intact (___ mm ___) — confirmed complete on inspection / repeat X-ray.
      Wound irrigated, left open / closed with ___, dressing applied.
      Post-procedure neurovascular status intact. No complications.`,
    disposition: `
      Tetanus: not required / booster given / immunoglobulin given. Antibiotics: not indicated / ___.
      Discharged home. Keep the wound clean and dry, elevate the hand, analgesia ___.
      Wound review in 48 hours.

      Return precautions: increasing pain, redness, swelling, pus, fever, swollen bent finger or pain on straightening it, numbness.
      Patient verbalized understanding.`,
    extras: [
      {
        label: "Removal not done — hand surgery referral",
        text: `
          Foreign body deeply embedded / close to ___ / removal attempt unsuccessful after ___ minutes.
          Wound dressed, hand splinted. Antibiotics ___. Tetanus ___.
          Referred to hand / plastic surgery: Dr. ___ at ___. Appointment / plan: ___.`
      }
    ],
    insurance: `
      X-RAY / ULTRASOUND — FOREIGN BODY LOCALIZATION
      Retained foreign body (___) in the right / left ___ following ___, with a visible punctum and localized pain / tenderness.
      Imaging is indicated to confirm and localize the foreign body, measure its depth and relation to bone and joint, and plan safe removal.`
  },
  {
    id: "animal-bite",
    title: "Animal / Human Bite",
    keywords: "animal bite dog bite cat bite human bite fight bite scratch puncture wound rabies tetanus cellulitis amoxicillin clavulanate",
    pearls: [
      "High-risk bites needing antibiotic prophylaxis: cat bites, human bites, hand/foot/face/genital wounds, puncture wounds, crush injury, wounds near joints or bone, delayed presentation, immunosuppression, asplenia, diabetes. Amoxicillin-clavulanate is first line.",
      "Do not close puncture wounds or hand bites primarily; face wounds can usually be closed after thorough irrigation.",
      "Knuckle wound from a punch = human 'fight bite' — X-ray, antibiotics, hand surgery review (joint penetration is common).",
      "Rabies post-exposure prophylaxis follows local public-health guidance based on animal, country and exposure category; contact public health promptly.",
      "Pasteurella infection (cat/dog) can appear within 12–24 hours."
    ],
    history: `
      ___-year-old male / female, medically free / known case of ___ (diabetes / immunosuppression / asplenia: no). Allergies: NKDA / ___.

      Presented ___ hours after a bite / scratch from a ___ (dog / cat / human / ___) to the right / left ___.
      Circumstances: provoked / unprovoked. Animal: owned / stray, vaccination status ___, available for observation: yes / no, behaving normally: yes / no / unknown.
      Tetanus: up to date / not up to date / unknown. Previous rabies vaccination: no / yes.
      Pain / bleeding / swelling: ___. No fever.`,
    exam: `
      Alert and oriented, not in distress. Vitals: T ___ °C, HR ___, BP ___/___.

      Right / left ___: ___ (puncture wounds ×___ / laceration ___ cm / abrasion / scratch). No / mild surrounding erythema, no discharge, no devitalized tissue, no foreign body (tooth).
      Underlying tendon function intact, joint not involved, no bony tenderness.
      Distal capillary refill < 2 s, sensation and movement intact. No lymphangitis or lymphadenopathy.`,
    mdm: `
      ___ bite to the right / left ___, high / low risk for infection (___).
      No evidence of established infection, tendon, joint or bone involvement.
      X-ray: ___ / not indicated.
      Rabies exposure risk: ___ (assessed per local public-health guidance). Tetanus: ___.`,
    procedure: `
      WOUND CARE
      Wound irrigated with ___ mL normal saline under pressure, debrided of devitalized tissue as needed.
      Left open / loosely approximated / closed (face) with ___.
      Dressing applied.`,
    disposition: `
      Antibiotic prophylaxis: amoxicillin-clavulanate ___ for 3–5 days / not indicated / alternative for penicillin allergy ___.
      Tetanus: not required / booster given / immunoglobulin given.
      Rabies: not indicated / post-exposure prophylaxis started — vaccine ± immunoglobulin, schedule ___ / referred to public health ___.

      Discharged home. Keep the wound clean, elevate the limb.
      Wound review in 24–48 hours (hand bites / high-risk wounds).

      Return precautions: increasing pain, redness, swelling, pus, red streaks, fever, reduced movement, numbness.
      Patient verbalized understanding.`,
    extras: [
      {
        label: "Specialist care not available here",
        text: `
          Specialist services for infected or complex bite wounds are not available at this facility. This was explained, and the patient was advised to attend ___ if symptoms worsen or further care is needed. Patient verbalized understanding.`
      }
    ]
  }
]);
