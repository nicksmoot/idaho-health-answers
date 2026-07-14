import Link from "next/link";

export default function NotFound() {
  return (
    <div style={{ minHeight: "100vh", background: "#FBF6EC", display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
      <div style={{ textAlign: "center", maxWidth: 440 }}>
        <div
          style={{
            width: 64,
            height: 64,
            borderRadius: 18,
            background: "linear-gradient(140deg,#16785F,#0E5444)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto 22px",
          }}
        >
          <span className="disp" style={{ color: "#fff", fontSize: 32, fontWeight: 800 }}>
            ?
          </span>
        </div>
        <h1 className="disp" style={{ fontSize: 30, color: "#15342B", fontWeight: 700, margin: "0 0 10px", letterSpacing: "-.02em" }}>
          We couldn’t find that page.
        </h1>
        <p style={{ fontSize: 16, color: "#6A6353", margin: "0 0 24px", lineHeight: 1.6 }}>
          It may have moved — but there are plenty of answers to explore, and your question is always welcome.
        </p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <Link href="/" style={{ background: "#16785F", color: "#fff", padding: "13px 24px", borderRadius: 12, fontWeight: 700, fontSize: 15, textDecoration: "none" }}>
            Back to home
          </Link>
          <Link href="/ask" style={{ background: "#EC6B3E", color: "#fff", padding: "13px 24px", borderRadius: 12, fontWeight: 700, fontSize: 15, textDecoration: "none" }}>
            Ask a question
          </Link>
        </div>
      </div>
    </div>
  );
}
