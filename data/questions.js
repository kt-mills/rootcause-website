// ---------------------------------------------------------------------------
// RootCause survey questions.
// Source: the questionnaire in docs/README.md — keep the two in sync.
//
// Add, remove, or reword questions here — the survey page reads this list.
// Each question needs:
//   - id:      a short unique string (used as the key in the submitted data,
//              and later by the recommendation rules — avoid renaming once used)
//   - section: which part of the survey it belongs to
//   - label:   the question shown to the person
//   - type:    "text" | "textarea" | "select" | "radio" | "multiselect"
//              ("multiselect" = checkboxes, "select all that apply")
//   - options: array of strings (needed for "select", "radio", "multiselect")
//   - hint:    optional small text shown under the question
// ---------------------------------------------------------------------------
export const QUESTIONS = [
  // --- Hair Type & Pattern -------------------------------------------------
  {
    id: "hair_pattern",
    section: "Hair Type & Pattern",
    label: "Which best describes your hair pattern?",
    hint: "TODO: add a visual of all 12 hair patterns",
    type: "radio",
    options: ["Straight (1a-1c)", "Wavy (2a-2c)", "Curly (3a-3c)", "Coily (4a-4c)"],
  },

  // --- Hair Density & Porosity --------------------------------------------
  {
    id: "hair_density",
    section: "Hair Density & Porosity",
    label: "How would you describe the thickness of your hair? (density)",
    type: "radio",
    options: ["Fine", "Medium", "Thick"],
  },
  {
    id: "porosity",
    section: "Hair Density & Porosity",
    label: "When your hair gets wet, how does it behave?",
    type: "radio",
    options: [
      "Absorbs water quickly, dries fast (high porosity)",
      "Takes a while to get wet, dries slowly (low porosity)",
      "Not sure or a mix of both listed above (medium/balanced porosity)",
    ],
  },

  // --- Color Treatment ----------------------------------------------------
  {
    id: "color_treatment",
    section: "Color Treatment",
    label: "Do you currently color-treat your hair?",
    type: "radio",
    options: [
      "No — Not color-treated ever, or in the past 2/3 years",
      "Yes — Balayage/Highlights",
      "Yes — Vivids (fantasy colors)",
      "Yes — Box color (at-home, single process)",
      "Yes — Bleached/Lightened (all-over)",
      "Yes — Permanent/Demi-permanent color (no bleaching/lightening)",
      "Yes — Other (henna, keratin color, etc.)",
    ],
  },
  {
    id: "color_touchup_frequency",
    section: "Color Treatment",
    label: "How often do you touch up your color?",
    type: "radio",
    options: [
      "Every 4–6 weeks",
      "Every 6–8 weeks",
      "Every 8–12 weeks",
      "As needed / no set schedule",
      "N/A — not color-treated",
    ],
  },

  // --- Current Concerns ---------------------------------------------------
  {
    id: "current_concerns",
    section: "Current Concerns",
    label: "Which of these do you currently deal with?",
    hint: "Select all that apply",
    type: "multiselect",
    options: [
      "Split ends",
      "Dryness",
      "Breakage",
      "Lack of shine/luster",
      "Frizz",
      "Scalp issues (itchy, flaky, oily)",
      "None of the above",
      "Product build up",
    ],
  },

  // --- Heat & Styling Habits ----------------------------------------------
  {
    id: "heat_styling_frequency",
    section: "Heat & Styling Habits",
    label: "How often do you use heat styling tools (blow dryer, flat iron, curling iron)?",
    type: "radio",
    options: ["Daily", "A few times a week", "Rarely", "Never"],
  },
  {
    id: "heat_protectant",
    section: "Heat & Styling Habits",
    label: "Do you typically use a heat protectant when styling with heat?",
    type: "radio",
    options: ["Always", "Sometimes", "Never", "N/A (don't use heat)"],
  },

  // --- Lifestyle & Environmental Exposure ---------------------------------
  {
    id: "activity_level",
    section: "Lifestyle & Environmental Exposure",
    label: "How frequent are you active? (gym, classes, sports)",
    type: "radio",
    options: ["Daily", "Several times a week", "Occasionally", "Rarely"],
  },
  {
    id: "sun_exposure",
    section: "Lifestyle & Environmental Exposure",
    label: "How much sun/outdoor exposure does your hair typically get?",
    type: "radio",
    options: ["Frequent (outdoors most days)", "Moderate", "Minimal"],
  },
  {
    id: "chlorine_saltwater",
    section: "Lifestyle & Environmental Exposure",
    label: "Are you frequently exposed to chlorine or saltwater (pool, ocean)?",
    type: "radio",
    options: ["Yes, regularly", "Occasionally", "Rarely/never"],
  },

  // --- Mechanical Damage Factors ------------------------------------------
  {
    id: "bedtime_hair",
    section: "Mechanical Damage Factors",
    label: "Before bed, how do you wear your hair?",
    hint: "Select all that apply",
    type: "multiselect",
    options: [
      "Satin/silk pillowcase, bonnet, scrunchie",
      "Hair band/ties/elastics",
      "Hair left loose (no covering/ties)",
    ],
  },
  {
    id: "tight_hairstyles",
    section: "Mechanical Damage Factors",
    label: "How often do you wear tight hairstyles (buns, ponytails, slick back style, on-scalp braids)?",
    type: "radio",
    options: ["Daily", "Frequently", "Occasionally", "Rarely"],
  },
  {
    id: "detangling",
    section: "Mechanical Damage Factors",
    label: "How do you typically detangle your hair?",
    type: "radio",
    options: ["Brush/comb, when dry", "Brush/comb, when wet"],
  },

  // --- Goals --------------------------------------------------------------
  {
    id: "hair_goals",
    section: "Goals",
    label: "What's your main hair goal right now?",
    hint: "Select all that apply",
    type: "multiselect",
    options: [
      "Length retention/growth",
      "Moisture/hydration",
      "Damage repair",
      "Definition (for curly/coily types)",
      "Volume",
      "Overall maintenance",
    ],
  },
];
