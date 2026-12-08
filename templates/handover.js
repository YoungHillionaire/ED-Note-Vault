EDNV.add("Handover", [
  {
    id: "handover-received",
    title: "Handover — Case Received",
    keywords: "handover received previous shift case received takeover pending results reassessment disposition",
    pearls: [
      "Use a structured format (I-PASS or SBAR) and read back the pending items and the 'if X then Y' plan.",
      "See the patient soon after handover — your reassessment is what makes the case yours.",
      "Clarify who has spoken to which specialty and what was agreed; document names and times."
    ],
    disposition: `
      CASE RECEIVED — HANDOVER
      Received from Dr. ___ at ___ (date/time).

      ___-year-old male / female, known case of ___ / medically free, presenting with ___.
      Working diagnosis: ___.

      Done so far:
      - Labs: ___
      - ECG: ___
      - Imaging: ___
      - Treatment: ___
      - Consults: ___

      Pending: ___.
      Plan handed over: ___ (if ___, then ___).

      Patient reviewed after handover at ___: ___ (clinical status, vitals).
      Plan: follow up pending results, reassess, and decide disposition.

      Handover received by: {{doctor}}`
  },
  {
    id: "handover-given",
    title: "Handover — Case Endorsed to Next Shift",
    keywords: "handover endorsed endorsement next shift handover given pending results disposition",
    pearls: [
      "Hand over the illness severity (stable / watcher / unstable) first.",
      "Give explicit contingencies: what result or change should trigger which action.",
      "Don't hand over a task you could finish in five minutes."
    ],
    disposition: `
      CASE ENDORSED — HANDOVER
      ___-year-old male / female, known case of ___ / medically free, presenting with ___.
      Illness severity: stable / watcher / unstable.
      Working diagnosis: ___.

      Done so far:
      - Labs: ___
      - ECG: ___
      - Imaging: ___
      - Treatment: ___
      - Consults: ___

      Current status: ___.
      Pending: ___.
      Plan / contingencies: ___ (if ___, then ___).

      Endorsed to Dr. ___ at ___ (date/time) for follow-up of pending results, reassessment and disposition.

      Handover given by: {{doctor}}`
  }
]);
