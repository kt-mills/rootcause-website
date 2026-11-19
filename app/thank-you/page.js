import Link from "next/link";

export default function ThankYou() {
  return (
    <main style={{ maxWidth: 640, margin: "4rem auto", padding: "0 1.5rem", fontFamily: "system-ui, sans-serif", lineHeight: 1.6, textAlign: "center" }}>
      <h1 style={{ fontSize: "2rem", marginBottom: "1rem" }}>Thank you!</h1>
      <p style={{ color: "#555", marginBottom: "2rem" }}>
        Your responses have been recorded.
      </p>
      <Link href="/" style={{ color: "#111", fontWeight: 600 }}>
        Back to home
      </Link>
    </main>
  );
}
