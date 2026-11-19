"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { QUESTIONS } from "@/data/questions";

// Questions are defined in data/questions.js — edit them there.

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
            {q.hint && (
              <p style={{ fontSize: "0.875rem", color: "#666", marginTop: "-0.25rem", marginBottom: "0.5rem" }}>
                {q.hint}
              </p>
            )}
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
            {q.type === "multiselect" && (
              <div>
                {q.options.map((opt) => {
                  const selected = answers[q.id] || [];
                  return (
                    <label key={opt} style={{ display: "block", fontWeight: 400, marginBottom: "0.25rem" }}>
                      <input
                        type="checkbox"
                        value={opt}
                        checked={selected.includes(opt)}
                        onChange={(e) =>
                          updateAnswer(
                            q.id,
                            e.target.checked
                              ? [...selected, opt]
                              : selected.filter((o) => o !== opt)
                          )
                        }
                        style={{ marginRight: "0.5rem" }}
                      />
                      {opt}
                    </label>
                  );
                })}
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
