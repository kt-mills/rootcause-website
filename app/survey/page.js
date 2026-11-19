"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

// ---------------------------------------------------------------------------
// Kamille: edit the QUESTIONS array below to add, remove, or reword questions.
// Each question needs:
//   - id:      a short unique string (used as the key in the submitted data)
//   - label:   the question shown to the person
//   - type:    "text" | "textarea" | "select" | "radio"
//   - options: array of strings (only needed for "select" and "radio")
// ---------------------------------------------------------------------------
const QUESTIONS = [
  {
    id: "hair_type",
    label: "How would you describe your hair type?",
    type: "select",
    options: ["Straight", "Wavy", "Curly", "Coily"],
  },
  {
    id: "wash_frequency",
    label: "How often do you wash your hair?",
    type: "radio",
    options: ["Daily", "Every 2-3 days", "Weekly", "Less than weekly"],
  },
  {
    id: "main_concern",
    label: "What's your biggest hair concern right now?",
    type: "textarea",
  },
];

export default function Survey() {
  const router = useRouter();
  const [answers, setAnswers] = useState({});

  function updateAnswer(id, value) {
    setAnswers((prev) => ({ ...prev, [id]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    // TODO: send `answers` to the backend API once it exists.
    console.log("Survey submitted:", answers);
    router.push("/thank-you");
  }

  return (
    <main style={{ maxWidth: 640, margin: "4rem auto", padding: "0 1.5rem", fontFamily: "system-ui, sans-serif", lineHeight: 1.6 }}>
      <h1 style={{ fontSize: "1.75rem", marginBottom: "1.5rem" }}>Hair Survey</h1>
      <form onSubmit={handleSubmit}>
        {QUESTIONS.map((q) => (
          <div key={q.id} style={{ marginBottom: "1.5rem" }}>
            <label style={{ display: "block", fontWeight: 600, marginBottom: "0.5rem" }}>
              {q.label}
            </label>
            {q.type === "text" && (
              <input
                type="text"
                value={answers[q.id] || ""}
                onChange={(e) => updateAnswer(q.id, e.target.value)}
                style={{ width: "100%", padding: "0.5rem", fontSize: "1rem" }}
              />
            )}
            {q.type === "textarea" && (
              <textarea
                value={answers[q.id] || ""}
                onChange={(e) => updateAnswer(q.id, e.target.value)}
                rows={4}
                style={{ width: "100%", padding: "0.5rem", fontSize: "1rem" }}
              />
            )}
            {q.type === "select" && (
              <select
                value={answers[q.id] || ""}
                onChange={(e) => updateAnswer(q.id, e.target.value)}
                style={{ width: "100%", padding: "0.5rem", fontSize: "1rem" }}
              >
                <option value="">-- choose one --</option>
                {q.options.map((opt) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
            )}
            {q.type === "radio" && (
              <div>
                {q.options.map((opt) => (
                  <label key={opt} style={{ display: "block", fontWeight: 400, marginBottom: "0.25rem" }}>
                    <input
                      type="radio"
                      name={q.id}
                      value={opt}
                      checked={answers[q.id] === opt}
                      onChange={(e) => updateAnswer(q.id, e.target.value)}
                      style={{ marginRight: "0.5rem" }}
                    />
                    {opt}
                  </label>
                ))}
              </div>
            )}
          </div>
        ))}
        <button
          type="submit"
          style={{
            padding: "0.75rem 1.5rem",
            background: "#111",
            color: "#fff",
            border: 0,
            borderRadius: 6,
            fontWeight: 600,
            fontSize: "1rem",
            cursor: "pointer",
          }}
        >
          Submit
        </button>
      </form>
    </main>
  );
}
