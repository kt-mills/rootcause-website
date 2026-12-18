// ---------------------------------------------------------------------------
// RootCause survey questions.
// This file is the single source of truth for the survey questions (website
// and database). docs/README.md has a readable copy — keep it in sync.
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
    label: "How would you describe the thickness (density) of your hair?",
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
      "Not sure, or a mix of both (medium/balanced porosity)",
    ],
  },

  // --- Color Treatment ----------------------------------------------------
  {
    id: "color_treatment",
    section: "Color Treatment",
    label: "Do you currently color-treat your hair?",
    type: "radio",
    options: [
      "No — not color-treated ever or in the last 2 years",
      "Yes — balayage/highlights",
      "Yes — vivids (fantasy colors)",
      "Yes — box color (at-home, single process)",
      "Yes — bleached/lightened (all-over)",
      "Yes — permanent/demi-permanent color (no bleaching/lightening)",
      "Yes — other (henna, keratin color, etc.)",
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
      "As needed (no set schedule)",
      "N/A (not color-treated)",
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
      "Product buildup",
      "None of the above",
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
    options: ["Always", "Sometimes", "Never", "N/A (I don't use heat)"],
  },

  // --- Lifestyle & Environmental Exposure ---------------------------------
  {
    id: "activity_level",
    section: "Lifestyle & Environmental Exposure",
    label: "How often do you sweat from exercise or activity?",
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
    label: "How often is your hair exposed to chlorine or saltwater (pool, ocean)?",
    type: "radio",
    options: ["Regularly", "Occasionally", "Rarely or never"],
  },

  // --- Mechanical Damage Factors ------------------------------------------
  {
    id: "bedtime_hair",
    section: "Mechanical Damage Factors",
    label: "How do you protect your hair at night?",
    hint: "Select all that apply",
    type: "multiselect",
    options: [
      "Satin/silk pillowcase or bonnet",
      "Cotton pillowcase (no protection)",
      "Hair tied up tightly",
      "Hair left loose",
    ],
  },
  {
    id: "tight_hairstyles",
    section: "Mechanical Damage Factors",
    label: "How often do you wear tight hairstyles (buns, ponytails, braids, twists, locs)?",
    type: "radio",
    options: ["Daily", "Frequently", "Occasionally", "Rarely"],
  },
  {
    id: "detangling",
    section: "Mechanical Damage Factors",
    label: "How do you typically detangle your hair?",
    type: "radio",
    options: [
      "Wide-tooth comb or fingers, on wet hair with conditioner",
      "Brush, on dry hair",
      "Brush, on damp hair",
      "I rarely detangle carefully",
    ],
  },

  // --- Goals --------------------------------------------------------------
  {
    id: "hair_goals",
    section: "Goals",
    label: "What's your main hair goal right now?",
    type: "radio",
    options: [
      "Length retention/growth",
      "Moisture/hydration",
      "Damage repair",
      "Definition (for curly/coily types)",
      "Volume",
    ],
  },
];
