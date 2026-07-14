import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Partner With Us",
  description: "It takes a community to answer a community. Newspapers and clinics — request a partnership.",
};

const CARDS = [
  {
    tag: "For Newspapers",
    icon: "📰",
    title: "Bring the column to your readers",
    points: [
      "A finished weekly column, every week",
      "Print-ready and web-ready versions",
      "Artwork, pull quotes, and a QR code included",
      "No-cost pilot — a genuine public service",
    ],
    cta: "Request a newspaper partnership",
    href: "/partners/newspaper",
    bg: "#FBEFD8",
    accent: "#9A6A18",
    bd: "#EAD6A6",
  },
  {
    tag: "For Clinics & Doctors",
    icon: "🩺",
    title: "Lend your expertise to your community",
    points: [
      "Answer only the questions you choose",
      "Clear credit to you and your clinic",
      "Attach local resources residents can use",
      "A light workflow — no heavy admin",
    ],
    cta: "Request to join the network",
    href: "/partners/clinic",
    bg: "#E6F0F8",
    accent: "#2E6DA4",
    bd: "#C8DCEE",
  },
  {
    tag: "For Sponsors",
    icon: "♥",
    title: "Power the health conversation",
    points: [
      "Make sure every answer comes with a next step",
      "Reach Idahoans through trusted newspapers",
      "Support the resource hub and care navigation",
      "Recognized as a founding community partner",
    ],
    cta: "Become a sponsor",
    href: "/partners/sponsor",
    bg: "#EAF1F5",
    accent: "#2F6E8F",
    bd: "#D2E1EA",
  },
];

export default function PartnersPage() {
  return (
    <div className="container-x" style={{ maxWidth: 1100, paddingTop: 40, paddingBottom: 60 }}>
      <div style={{ textAlign: "center", marginBottom: 34, maxWidth: "40em", marginLeft: "auto", marginRight: "auto" }}>
        <div style={{ fontSize: 12.5, letterSpacing: ".14em", textTransform: "uppercase", color: "#EC6B3E", fontWeight: 700, marginBottom: 8 }}>
          Partner with us
        </div>
        <h1 className="disp h-section" style={{ color: "#15342B", margin: "0 0 10px", fontWeight: 700, letterSpacing: "-.02em" }}>
          It takes a community to answer a community.
        </h1>
        <p style={{ fontSize: 16, color: "#6A6353", margin: 0 }}>
          This is a shared, nonprofit project. Tell us a little about you and we’ll be in touch within a few days.
        </p>
      </div>
      <div className="grid-3" style={{ gap: 20 }}>
        {CARDS.map((p) => (
          <div key={p.tag} style={{ background: p.bg, border: `1px solid ${p.bd}`, borderRadius: 22, padding: 30, display: "flex", flexDirection: "column" }}>
            <span style={{ width: 56, height: 56, borderRadius: 16, background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, marginBottom: 16 }}>
              {p.icon}
            </span>
            <div style={{ fontSize: 11.5, letterSpacing: ".1em", textTransform: "uppercase", color: p.accent, fontWeight: 700, marginBottom: 8 }}>
              {p.tag}
            </div>
            <div className="disp" style={{ fontSize: 23, lineHeight: 1.15, color: "#15342B", fontWeight: 700, marginBottom: 18, letterSpacing: "-.01em" }}>
              {p.title}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 24, flex: 1 }}>
              {p.points.map((pt) => (
                <div key={pt} style={{ display: "flex", gap: 10, alignItems: "flex-start", fontSize: 14, lineHeight: 1.45, color: "#3D4A40" }}>
                  <span style={{ color: p.accent, fontWeight: 700 }}>✓</span>
                  <span>{pt}</span>
                </div>
              ))}
            </div>
            <Link
              href={p.href}
              style={{ background: p.accent, color: "#fff", border: "none", padding: "13px 20px", borderRadius: 12, fontWeight: 700, fontSize: 14.5, textDecoration: "none", textAlign: "center" }}
            >
              {p.cta} →
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
