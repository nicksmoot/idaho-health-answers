import Link from "next/link";
import type { Metadata } from "next";
import { getResources } from "@/lib/queries";
import { RESOURCE_TOOLS } from "@/lib/content";
import { sponsor, sponsorTheme } from "@/lib/sponsor";

export const metadata: Metadata = {
  title: "Resources & Tools",
  description:
    "Tools and resources to help Idahoans take the next step — find care, understand coverage, and stay healthy. Free or low-cost.",
};

export const dynamic = "force-dynamic";

export default async function ResourcesPage() {
  const resources = await getResources();
  const t = sponsorTheme;

  return (
    <div className="container-x" style={{ paddingTop: 34, paddingBottom: 60 }}>
      {/* hero */}
      <div style={{ background: `linear-gradient(120deg,${t.gradFrom},${t.gradTo})`, borderRadius: 24, padding: 44, color: "#fff", marginBottom: 34 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12, flexWrap: "wrap" }}>
          <span style={{ fontSize: 12, letterSpacing: ".12em", textTransform: "uppercase", color: "#DCEAF1", fontWeight: 700 }}>
            {sponsor.enabled ? "Presented by" : "A community resource"}
          </span>
          {sponsor.enabled && (
            <span className="disp" style={{ fontWeight: 700, fontSize: 22, color: "#fff" }}>
              {sponsor.name} <span style={{ fontSize: 16 }}>♥</span>
            </span>
          )}
        </div>
        <h1 className="disp h-net" style={{ fontWeight: 700, letterSpacing: "-.02em", margin: "0 0 12px", lineHeight: 1.08, maxWidth: "16em" }}>
          Tools &amp; resources to help you take the next step.
        </h1>
        <p style={{ fontSize: 15.5, lineHeight: 1.6, color: "#DCEAF1", margin: 0, maxWidth: "42em" }}>
          Beyond every answer, Idaho Health Answers helps you find care, understand coverage, and stay healthy — many
          tools are free, whatever your coverage.
        </p>
      </div>

      {/* sponsor spotlight OR open-to-sponsor callout */}
      {sponsor.enabled ? (
        <div className="net-grid" style={{ background: "#fff", border: `1px solid ${t.line}`, borderRadius: 22, padding: 38, marginBottom: 34 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16, flexWrap: "wrap" }}>
              <span style={{ flex: "none", width: 48, height: 48, borderRadius: 14, background: t.soft, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, color: t.accent }}>
                ♥
              </span>
              <span className="disp" style={{ fontWeight: 700, fontSize: 25, color: t.accent }}>
                {sponsor.name}
              </span>
            </div>
            <h2 className="disp h-net" style={{ color: t.text, margin: "0 0 14px", fontWeight: 700, letterSpacing: "-.02em", lineHeight: 1.1 }}>
              A founding partner in Idaho’s health conversation.
            </h2>
            <p style={{ fontSize: 16, lineHeight: 1.65, color: t.muted, margin: "0 0 12px", maxWidth: "38em" }}>
              {sponsor.tagline ||
                `${sponsor.name} is the presenting partner that makes Idaho Health Answers possible — and the reason every answer can point to real, practical help.`}
            </p>
            <p style={{ fontSize: 16, lineHeight: 1.65, color: t.text, margin: 0, fontWeight: 600 }}>
              That’s the promise of this partnership: you never get just an answer — you get a next step.
            </p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <SpotlightRow theme={t} icon="⭐">
              <strong>Presenting partner</strong> of the entire project, statewide.
            </SpotlightRow>
            {sponsor.phone && (
              <SpotlightRow theme={t} icon="📞">
                <strong>Member Support</strong>
                <br />
                <span style={{ color: t.accent, fontWeight: 700 }}>{sponsor.phone}</span>
              </SpotlightRow>
            )}
            <SpotlightRow theme={t} icon="🎁">
              Many tools are <strong>free to use</strong> — whatever your coverage.
            </SpotlightRow>
          </div>
        </div>
      ) : (
        <div style={{ background: "#FBEFD8", border: "1px solid #EAD6A6", borderRadius: 20, padding: 30, marginBottom: 34, display: "flex", gap: 20, alignItems: "center", flexWrap: "wrap" }}>
          <span style={{ flex: "none", width: 56, height: 56, borderRadius: 16, background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28 }}>🤝</span>
          <div style={{ flex: 1, minWidth: 260 }}>
            <div className="disp" style={{ fontSize: 20, fontWeight: 700, color: "#15342B", marginBottom: 6 }}>
              This resource hub is looking for a founding sponsor.
            </div>
            <p style={{ fontSize: 14.5, lineHeight: 1.6, color: "#7A5A18", margin: 0 }}>
              Help make sure every answer comes with a real next step for Idahoans. A mission-aligned sponsor powers the
              tools, resource line, and care navigation featured here.
            </p>
          </div>
          <Link href="/partners" style={{ background: "#9A6A18", color: "#fff", border: "none", padding: "13px 22px", borderRadius: 12, fontWeight: 700, fontSize: 14.5, textDecoration: "none", whiteSpace: "nowrap" }}>
            Become a sponsor →
          </Link>
        </div>
      )}

      <div className="disp" style={{ fontSize: 22, color: "#15342B", fontWeight: 700, margin: "0 0 16px", letterSpacing: "-.01em" }}>
        Health tools &amp; programs
      </div>
      <div className="grid-4" style={{ marginBottom: 40, gap: 16 }}>
        {RESOURCE_TOOLS.map((tool) => (
          <div key={tool.title} style={{ background: "#fff", border: `1px solid ${t.line}`, borderRadius: 16, padding: 22 }}>
            <span style={{ display: "flex", width: 48, height: 48, borderRadius: 14, background: t.soft, alignItems: "center", justifyContent: "center", fontSize: 23, marginBottom: 14 }}>
              {tool.icon}
            </span>
            <div className="disp" style={{ fontWeight: 600, fontSize: 17, color: t.text, marginBottom: 7 }}>
              {tool.title}
            </div>
            <p style={{ fontSize: 13.5, color: t.muted, lineHeight: 1.5, margin: 0 }}>{tool.body}</p>
          </div>
        ))}
      </div>

      <div className="disp" style={{ fontSize: 22, color: "#15342B", fontWeight: 700, margin: "0 0 8px", letterSpacing: "-.01em" }}>
        Local resource directory
      </div>
      <p style={{ fontSize: 14.5, color: "#6A6353", margin: "0 0 18px" }}>
        Clinics, crisis lines, and assistance across Idaho — many free or low-cost.
      </p>
      <div className="grid-2" style={{ gap: 16 }}>
        {resources.map((r) => (
          <div
            key={r.id}
            style={{ background: "#fff", border: "1px solid #EADFCB", borderRadius: 16, padding: 20, display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 14 }}
          >
            <div>
              <div className="disp" style={{ fontSize: 18, color: "#15342B", fontWeight: 600, marginBottom: 3 }}>
                {r.name}
              </div>
              <div style={{ fontSize: 12.5, color: "#16785F", fontWeight: 600, marginBottom: 10 }}>{r.category}</div>
              <div style={{ fontSize: 13.5, color: "#6A6353", lineHeight: 1.6 }}>
                {r.city} · <span style={{ color: "#15342B", fontWeight: 600 }}>{r.phone}</span>
                <br />
                {r.cost}
              </div>
            </div>
            {r.sponsored && sponsor.enabled && (
              <span style={{ flex: "none", background: t.soft, color: t.accent, fontSize: 10, fontWeight: 700, letterSpacing: ".05em", padding: "4px 9px", borderRadius: 20, textTransform: "uppercase" }}>
                {sponsor.name}
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function SpotlightRow({ theme, icon, children }: { theme: typeof sponsorTheme; icon: string; children: React.ReactNode }) {
  return (
    <div style={{ background: theme.soft, borderRadius: 16, padding: "18px 20px", display: "flex", gap: 14, alignItems: "center" }}>
      <span style={{ flex: "none", width: 42, height: 42, borderRadius: 12, background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>
        {icon}
      </span>
      <div style={{ fontSize: 14, lineHeight: 1.4, color: theme.text }}>{children}</div>
    </div>
  );
}
