"use client";

import Link from "next/link";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { ASK_TOPICS, URGENCY_OPTIONS } from "@/lib/content";

const inputStyle: React.CSSProperties = {
  width: "100%",
  border: "1px solid #E3D9C5",
  borderRadius: 11,
  padding: 12,
  fontSize: 15,
  background: "#fff",
  color: "#1E2620",
  outline: "none",
};

export default function AskForm() {
  const params = useSearchParams();
  const [question, setQuestion] = useState(params.get("q") || "");
  const [topic, setTopic] = useState("");
  const [zip, setZip] = useState("");
  const [urgency, setUrgency] = useState("");
  const [anon, setAnon] = useState(false);
  const [understood, setUnderstood] = useState(false);
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const reset = () => {
    setQuestion("");
    setTopic("");
    setZip("");
    setUrgency("");
    setAnon(false);
    setUnderstood(false);
    setConsent(false);
    setError("");
    setDone(false);
  };

  const submit = async () => {
    if (!question.trim()) return setError("Please enter your question.");
    if (!understood || !consent) return setError("Please check both boxes to continue.");
    setError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/questions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: question,
          category: topic,
          zip,
          urgency: urgency || "No",
          anonymous: anon,
          understood,
          consent,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || "Something went wrong. Please try again.");
        return;
      }
      setDone(true);
      window.scrollTo(0, 0);
    } catch {
      setError("We couldn’t reach the server. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (done) {
    return (
      <div className="container-x" style={{ maxWidth: 600, paddingTop: 72, paddingBottom: 90, textAlign: "center" }}>
        <div style={{ width: 72, height: 72, borderRadius: "50%", background: "#E7F1EA", border: "2px solid #16785F", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 24px", fontSize: 32, color: "#0E5444" }}>
          ✓
        </div>
        <h1 className="disp h-art" style={{ color: "#15342B", margin: "0 0 14px", fontWeight: 700, letterSpacing: "-.02em" }}>
          Thank you. Your question is in.
        </h1>
        <p style={{ fontSize: 16.5, lineHeight: 1.65, color: "#6A6353", margin: "0 0 30px" }}>
          We review questions weekly. Not every one can be answered directly, but common and important questions may be
          chosen for a future article — helping you and your neighbors alike.
        </p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <Link href="/answers" style={{ background: "#16785F", color: "#fff", border: "none", padding: "14px 26px", borderRadius: 12, fontWeight: 700, fontSize: 15, textDecoration: "none" }}>
            Browse recent answers
          </Link>
          <button onClick={reset} style={{ background: "#fff", color: "#15342B", border: "1px solid #E3D9C5", padding: "14px 26px", borderRadius: 12, fontWeight: 700, fontSize: 15 }}>
            Ask another
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container-x ask-grid" style={{ maxWidth: 920, paddingTop: 34, paddingBottom: 60 }}>
      <div>
        <div style={{ fontSize: 12.5, letterSpacing: ".14em", textTransform: "uppercase", color: "#16785F", fontWeight: 700, marginBottom: 8 }}>
          Confidential · Free
        </div>
        <h1 className="disp h-art" style={{ color: "#15342B", margin: "0 0 10px", fontWeight: 700, letterSpacing: "-.02em", lineHeight: 1.06 }}>
          Ask a health question
        </h1>
        <p style={{ fontSize: 16, lineHeight: 1.6, color: "#6A6353", margin: "0 0 26px" }}>
          Take a breath — there are no silly questions here. Share as much or as little as you like. You can stay
          completely anonymous.
        </p>

        <label style={{ display: "block", fontWeight: 700, fontSize: 14, color: "#15342B", marginBottom: 8 }}>
          Your question <span style={{ color: "#B33A1E" }}>*</span>
        </label>
        <textarea
          value={question}
          onChange={(e) => {
            setQuestion(e.target.value);
            setError("");
          }}
          placeholder="For example: Why do I feel dizzy when I stand up too fast?"
          rows={4}
          style={{ ...inputStyle, borderRadius: 13, padding: 14, fontSize: 15.5, lineHeight: 1.5, resize: "vertical", marginBottom: 20 }}
        />

        <div className="grid-2" style={{ marginBottom: 20 }}>
          <div>
            <label style={{ display: "block", fontWeight: 700, fontSize: 14, color: "#15342B", marginBottom: 8 }}>Topic</label>
            <select value={topic} onChange={(e) => setTopic(e.target.value)} style={inputStyle}>
              <option value="">Choose a topic…</option>
              {ASK_TOPICS.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label style={{ display: "block", fontWeight: 700, fontSize: 14, color: "#15342B", marginBottom: 8 }}>
              ZIP code <span style={{ fontWeight: 400, color: "#A79F8C" }}>(optional)</span>
            </label>
            <input value={zip} onChange={(e) => setZip(e.target.value.replace(/\D/g, "").slice(0, 5))} placeholder="e.g. 83814" maxLength={5} style={inputStyle} />
          </div>
        </div>

        <div style={{ background: "#fff", border: "1px solid #E3D9C5", borderRadius: 14, padding: "18px 20px", marginBottom: 20 }}>
          <div style={{ fontWeight: 700, fontSize: 14, color: "#15342B", marginBottom: 12 }}>Is this question urgent?</div>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            {URGENCY_OPTIONS.map((u) => {
              const active = urgency === u;
              return (
                <button
                  key={u}
                  onClick={() => setUrgency(u)}
                  style={{
                    background: active ? "#15342B" : "#fff",
                    border: `1px solid ${active ? "#15342B" : "#E3D9C5"}`,
                    color: active ? "#fff" : "#3D4A40",
                    padding: "9px 18px",
                    borderRadius: 10,
                    fontWeight: 600,
                    fontSize: 14,
                  }}
                >
                  {u}
                </button>
              );
            })}
          </div>
          {urgency === "Yes" && (
            <div style={{ marginTop: 14, background: "#FCEAE3", border: "1px solid #F2C5B3", borderRadius: 11, padding: "14px 16px" }}>
              <p style={{ margin: 0, fontSize: 14, lineHeight: 1.55, color: "#774436" }}>
                <strong style={{ color: "#B33A1E" }}>Please don’t wait for a reply from us.</strong> Call 911, go to
                urgent care, or contact your provider now. You can still submit so we can learn from it.
              </p>
            </div>
          )}
        </div>

        <button
          onClick={() => setAnon((a) => !a)}
          style={{
            width: "100%",
            textAlign: "left",
            background: "#fff",
            border: `1px solid ${anon ? "#16785F" : "#E3D9C5"}`,
            borderRadius: 13,
            padding: "14px 16px",
            marginBottom: 18,
            display: "flex",
            alignItems: "center",
            gap: 12,
          }}
        >
          <span style={{ flex: "none", width: 22, height: 22, borderRadius: 6, border: `2px solid ${anon ? "#16785F" : "#E3D9C5"}`, background: anon ? "#16785F" : "#fff", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 13 }}>
            {anon ? "✓" : ""}
          </span>
          <span>
            <span style={{ fontWeight: 700, fontSize: 14.5, color: "#15342B", display: "block" }}>Submit anonymously</span>
            <span style={{ fontSize: 13, color: "#8A8270" }}>We won’t ask for your name or contact details.</span>
          </span>
        </button>

        <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 20 }}>
          <Checkbox checked={understood} onToggle={() => setUnderstood((v) => !v)}>
            I understand this is for general health education and not personal medical diagnosis.
          </Checkbox>
          <Checkbox checked={consent} onToggle={() => setConsent((v) => !v)}>
            I consent to my question being reviewed and possibly published anonymously to help others.
          </Checkbox>
        </div>

        {error && (
          <div style={{ background: "#FCEAE3", border: "1px solid #F2C5B3", borderRadius: 11, padding: "11px 14px", marginBottom: 16, fontSize: 13.5, color: "#B33A1E", fontWeight: 600 }}>
            {error}
          </div>
        )}

        <button
          onClick={submit}
          disabled={submitting}
          style={{ background: "#16785F", color: "#fff", border: "none", padding: "15px 28px", borderRadius: 13, fontWeight: 700, fontSize: 16, width: "100%", opacity: submitting ? 0.7 : 1 }}
        >
          {submitting ? "Submitting…" : "Submit my question"}
        </button>
      </div>

      <aside style={{ position: "sticky", top: 90, display: "flex", flexDirection: "column", gap: 16 }}>
        <div style={{ background: "#FCEAE3", border: "1px solid #F2C5B3", borderRadius: 14, padding: "16px 18px" }}>
          <div className="disp" style={{ fontWeight: 700, color: "#B33A1E", fontSize: 14.5, marginBottom: 6 }}>🚨 If this is an emergency</div>
          <p style={{ margin: 0, fontSize: 13, lineHeight: 1.55, color: "#774436" }}>
            This service doesn’t provide emergency care or diagnosis. For chest pain, trouble breathing, stroke signs, or
            suicidal thoughts, call <strong>911</strong> or <strong>988</strong>.
          </p>
        </div>
        <div style={{ background: "#fff", border: "1px solid #EADFCB", borderRadius: 14, padding: "16px 18px" }}>
          <div style={{ fontWeight: 700, fontSize: 13.5, color: "#15342B", marginBottom: 10 }}>What happens next</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10, fontSize: 13, lineHeight: 1.5, color: "#6A6353" }}>
            <div>①&nbsp; We review questions every week.</div>
            <div>②&nbsp; A local clinician may answer yours.</div>
            <div>③&nbsp; The answer is published for everyone.</div>
          </div>
        </div>
      </aside>
    </div>
  );
}

function Checkbox({ checked, onToggle, children }: { checked: boolean; onToggle: () => void; children: React.ReactNode }) {
  return (
    <button onClick={onToggle} style={{ textAlign: "left", background: "none", border: "none", padding: 0, display: "flex", alignItems: "flex-start", gap: 11 }}>
      <span style={{ flex: "none", width: 20, height: 20, borderRadius: 6, border: `2px solid ${checked ? "#16785F" : "#D8CDB6"}`, background: checked ? "#16785F" : "#fff", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 12, marginTop: 1 }}>
        {checked ? "✓" : ""}
      </span>
      <span style={{ fontSize: 13.5, lineHeight: 1.5, color: "#3D4A40" }}>{children}</span>
    </button>
  );
}
