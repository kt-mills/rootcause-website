import Link from "next/link";

export default function Home() {
  return (
    <main style={{ maxWidth: 640, margin: "4rem auto", padding: "0 1.5rem", fontFamily: "system-ui, sans-serif", lineHeight: 1.6 }}>
      <h1 style={{ fontSize: "2.25rem", marginBottom: "0.5rem" }}>RootCause Hair Survey</h1>
      <p style={{ color: "#555", marginBottom: "2rem" }}>
        Help us understand hair care routines by answering a short survey.
        Your responses are anonymous and will be used to explore trends in hair health.
      </p>
      <Link
        href="/survey"
        style={{
          display: "inline-block",
          padding: "0.75rem 1.5rem",
          background: "#111",
          color: "#fff",
          borderRadius: 6,
          textDecoration: "none",
          fontWeight: 600,
        }}
      >
        Start the survey
      </Link>
    </main>
  );
}
