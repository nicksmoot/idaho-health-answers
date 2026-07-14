"use client";

import Link from "next/link";
import { useState } from "react";

type Field = {
  key: string;
  label: string;
  placeholder?: string;
  type?: "input" | "textarea" | "select";
  options?: string[];
};

export type PartnerFormConfig = {
  kind: "newspaper" | "clinic" | "sponsor";
  tag: string;
  tagBg: string;
  tagFg: string;
  title: string;
  subtitle: string;
  accent: string;
  submitLabel: string;
  confirmMsg: string;
  rows: Field[][]; // each inner array = one responsive row
};

const baseInput: React.CSSProperties = {
  width: "100%",
  marginTop: 7,
  border: "1px solid #E3D9C5",
  borderRadius: 10,
  padding: 12,
  fontSize: 15,
  outline: "none",
  background: "#FBF6EC",
};

export default function PartnerForm({ config }: { config: PartnerFormConfig }) {
  const [values, setValues] = useState<Record<string, string>>({});
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const set = (k: string, v: string) => {
    setValues((s) => ({ ...s, [k]: v }));
    setError("");
  };

  const submit = async () => {
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/partners", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: config.kind, ...values }),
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
          Thank you — we’ll be in touch.
        </h1>
        <p style={{ fontSize: 16.5, lineHeight: 1.65, color: "#6A6353", margin: "0 0 30px" }}>{config.confirmMsg}</p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <Link href="/" style={{ background: "#16785F", color: "#fff", border: "none", padding: "14px 26px", borderRadius: 12, fontWeight: 700, fontSize: 15, textDecoration: "none" }}>
            Back to home
          </Link>
          <Link href="/answers" style={{ background: "#fff", color: "#15342B", border: "1px solid #E3D9C5", padding: "14px 26px", borderRadius: 12, fontWeight: 700, fontSize: 15, textDecoration: "none" }}>
            Browse answers
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container-x" style={{ maxWidth: 720, paddingTop: 34, paddingBottom: 60 }}>
      <Link href="/partners" style={{ color: "#16785F", fontWeight: 700, fontSize: 13.5, textDecoration: "none", display: "inline-block", marginBottom: 20 }}>
        ← Partner options
      </Link>
      <span style={{ display: "inline-flex", alignItems: "center", gap: 8, background: config.tagBg, color: config.tagFg, fontSize: 12, fontWeight: 700, padding: "6px 13px", borderRadius: 20, marginBottom: 14 }}>
        {config.tag}
      </span>
      <h1 className="disp h-art" style={{ color: "#15342B", margin: "0 0 8px", fontWeight: 700, letterSpacing: "-.02em", lineHeight: 1.08 }}>
        {config.title}
      </h1>
      <p style={{ fontSize: 16, color: "#6A6353", margin: "0 0 28px" }}>{config.subtitle}</p>

      <div style={{ background: "#fff", border: "1px solid #EADFCB", borderRadius: 20, padding: 28, display: "flex", flexDirection: "column", gap: 18 }}>
        {config.rows.map((row, ri) => (
          <div key={ri} className={row.length > 1 ? "grid-2" : undefined} style={row.length > 1 ? { gap: 16 } : undefined}>
            {row.map((f) => (
              <label key={f.key} style={{ display: "block" }}>
                <span style={{ fontWeight: 700, fontSize: 13.5, color: "#15342B" }}>{f.label}</span>
                {f.type === "textarea" ? (
                  <textarea
                    rows={3}
                    placeholder={f.placeholder}
                    value={values[f.key] || ""}
                    onChange={(e) => set(f.key, e.target.value)}
                    style={{ ...baseInput, resize: "vertical" }}
                  />
                ) : f.type === "select" ? (
                  <select value={values[f.key] || ""} onChange={(e) => set(f.key, e.target.value)} style={baseInput}>
                    <option value="">Choose…</option>
                    {f.options?.map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                ) : (
                  <input
                    placeholder={f.placeholder}
                    value={values[f.key] || ""}
                    onChange={(e) => set(f.key, e.target.value)}
                    style={baseInput}
                  />
                )}
              </label>
            ))}
          </div>
        ))}

        {error && (
          <div style={{ background: "#FCEAE3", border: "1px solid #F2C5B3", borderRadius: 10, padding: "11px 14px", fontSize: 13.5, color: "#B33A1E", fontWeight: 600 }}>
            {error}
          </div>
        )}

        <button
          onClick={submit}
          disabled={submitting}
          style={{ background: config.accent, color: "#fff", border: "none", padding: 15, borderRadius: 12, fontWeight: 700, fontSize: 16, opacity: submitting ? 0.7 : 1 }}
        >
          {submitting ? "Sending…" : config.submitLabel}
        </button>
      </div>
    </div>
  );
}
