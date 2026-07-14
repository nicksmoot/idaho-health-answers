import type { Metadata } from "next";
import { sponsor } from "@/lib/sponsor";

export const metadata: Metadata = {
  title: "About the project",
  description:
    "A nonprofit community health project led by Idaho’s local newspapers and community health clinics.",
};

const ROLES = [
  { who: "Residents", does: "Ask questions anonymously and for free.", color: "#16785F" },
  { who: "Clinicians", does: "Answer in plain, trustworthy language.", color: "#2E6DA4" },
  { who: "Newspapers", does: "Publish the column for their readers.", color: "#9A6A18" },
  sponsor.enabled
    ? { who: sponsor.name, does: "Presenting sponsor & resource partner.", color: "#2F6E8F" }
    : { who: "Sponsors", does: "Power the resources — your organization here.", color: "#2F6E8F" },
];

export default function AboutPage() {
  return (
    <div className="container-x" style={{ maxWidth: 740, paddingTop: 46, paddingBottom: 64 }}>
      <div style={{ fontSize: 12.5, letterSpacing: ".14em", textTransform: "uppercase", color: "#16785F", fontWeight: 700, marginBottom: 10 }}>
        About the project
      </div>
      <h1 className="disp h-art" style={{ color: "#15342B", margin: "0 0 20px", fontWeight: 700, letterSpacing: "-.02em", lineHeight: 1.08 }}>
        A health column for the whole state, written by the people who care for it.
      </h1>
      <p style={{ fontSize: 17, lineHeight: 1.7, color: "#3D4A40", margin: "0 0 18px" }}>
        Idaho Health Answers is a nonprofit community health project{" "}
        <strong>led by Idaho’s local newspapers and community health clinics</strong>
        {sponsor.enabled ? <> — presented with support from {sponsor.name}</> : null} — coordinated by Innovation
        Collective, alongside Heritage Health and the Idaho Community Health Center Association.
      </p>
      <p style={{ fontSize: 17, lineHeight: 1.7, color: "#3D4A40", margin: "0 0 18px" }}>
        It started with a simple belief: that the people who inform our communities — our newspapers — and the people who
        care for them — our clinics — could create something better together. Not a feed of headlines, but a real,
        meaningful conversation about the health questions that matter most to Idahoans.
      </p>
      <p style={{ fontSize: 17, lineHeight: 1.7, color: "#3D4A40", margin: "0 0 32px" }}>
        Residents ask questions, anonymously and free. Local experts answer in plain language. Those answers are
        published online and in newspapers across Idaho, so one good question can help an entire community.
      </p>
      <div className="grid-2" style={{ marginBottom: 32 }}>
        {ROLES.map((r) => (
          <div key={r.who} style={{ background: "#fff", border: "1px solid #EADFCB", borderRadius: 16, padding: "18px 20px" }}>
            <div className="disp" style={{ fontWeight: 700, fontSize: 15, color: r.color, marginBottom: 5 }}>
              {r.who}
            </div>
            <div style={{ fontSize: 13.5, lineHeight: 1.5, color: "#6A6353" }}>{r.does}</div>
          </div>
        ))}
      </div>
      <div style={{ background: "#FBF1DC", border: "1px solid #EAD6A6", borderRadius: 16, padding: "18px 20px", fontSize: 14, lineHeight: 1.6, color: "#7A5A18" }}>
        <strong>A note on what this is — and isn’t.</strong> This project offers general health education. It is not
        medical diagnosis and does not replace your doctor. In an emergency, always call 911 or 988.
      </div>
    </div>
  );
}
