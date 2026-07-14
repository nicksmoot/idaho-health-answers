import Link from "next/link";
import type { Metadata } from "next";
import { getClinics, getExperts } from "@/lib/queries";
import { sponsorSuffix } from "@/lib/sponsor";

export const metadata: Metadata = {
  title: "Clinic Network",
  description:
    "The real, licensed Idaho clinicians behind every answer — anchored by Heritage Health and built with community health centers statewide.",
};

export const dynamic = "force-dynamic";

export default async function NetworkPage() {
  const [clinics, experts] = await Promise.all([getClinics(), getExperts()]);

  return (
    <div className="container-x" style={{ paddingTop: 34, paddingBottom: 60 }}>
      {/* hero band */}
      <div className="net-grid" style={{ background: "#15342B", borderRadius: 24, padding: 44, color: "#fff", marginBottom: 34 }}>
        <div>
          <div style={{ fontSize: 12.5, letterSpacing: ".14em", textTransform: "uppercase", color: "#7FD0BC", fontWeight: 700, marginBottom: 10 }}>
            Idaho’s clinic network
          </div>
          <h1 className="disp h-net" style={{ fontWeight: 700, letterSpacing: "-.02em", margin: "0 0 14px", lineHeight: 1.08 }}>
            The real, licensed clinicians behind every answer.
          </h1>
          <p style={{ fontSize: 15.5, lineHeight: 1.6, color: "#B7D6CC", margin: 0 }}>
            Anchored by Heritage Health in Coeur d’Alene and built with community health centers statewide — in
            partnership with the Idaho Community Health Center Association.
          </p>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={{ background: "#fff", borderRadius: 16, padding: 18, display: "flex", alignItems: "center", gap: 14 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logos/heritage-health.png" alt="Heritage Health" style={{ height: 44, objectFit: "contain" }} />
            <span style={{ background: "#E7F1EA", color: "#16785F", fontWeight: 700, padding: "3px 10px", borderRadius: 20, fontSize: 11 }}>
              ANCHOR
            </span>
          </div>
          <div style={{ background: "#fff", borderRadius: 16, padding: 18, display: "flex", alignItems: "center", gap: 14 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logos/ichca.png" alt="ICHCA" style={{ height: 50, objectFit: "contain" }} />
          </div>
        </div>
      </div>

      <div className="disp" style={{ fontSize: 22, color: "#15342B", fontWeight: 700, margin: "0 0 16px", letterSpacing: "-.01em" }}>
        Participating clinics
      </div>
      <div className="grid-3" style={{ marginBottom: 40 }}>
        {clinics.map((c) => (
          <div key={c.id} style={{ background: "#fff", border: "1px solid #EADFCB", borderRadius: 16, padding: 20 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8, marginBottom: 6 }}>
              <div className="disp" style={{ fontSize: 18, fontWeight: 600, color: "#15342B" }}>
                {c.name}
              </div>
              {c.anchor && (
                <span style={{ flex: "none", background: "#E7F1EA", color: "#16785F", fontWeight: 700, padding: "3px 9px", borderRadius: 20, fontSize: 10 }}>
                  ANCHOR
                </span>
              )}
            </div>
            <div style={{ fontSize: 13, color: "#16785F", fontWeight: 600, marginBottom: 10 }}>{c.city}</div>
            <div style={{ fontSize: 13.5, color: "#6A6353", lineHeight: 1.5 }}>{c.services}</div>
          </div>
        ))}
      </div>

      <div className="disp" style={{ fontSize: 22, color: "#15342B", fontWeight: 700, margin: "0 0 16px", letterSpacing: "-.01em" }}>
        Meet the experts
      </div>
      <div className="grid-2" style={{ marginBottom: 34, gap: 18 }}>
        {experts.map((e) => (
          <div key={e.id} style={{ background: "#fff", border: "1px solid #EADFCB", borderRadius: 18, padding: 22, display: "flex", gap: 16 }}>
            <div
              className="disp"
              style={{
                flex: "none",
                width: 60,
                height: 60,
                borderRadius: "50%",
                background: e.color,
                color: "#fff",
                fontSize: 20,
                fontWeight: 700,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {e.initials}
            </div>
            <div style={{ flex: 1 }}>
              <div className="disp" style={{ fontSize: 19, color: "#15342B", fontWeight: 600 }}>
                {e.name}
              </div>
              <div style={{ fontSize: 13, color: "#16785F", fontWeight: 600 }}>{e.credentials}</div>
              <div style={{ fontSize: 13, color: "#8A8270", marginBottom: 10 }}>
                {e.org} · {e.market}
                <span style={{ color: "#2F6E8F", fontWeight: 700 }}>{sponsorSuffix(e.org)}</span>
              </div>
              <p style={{ fontSize: 13.5, lineHeight: 1.55, color: "#6A6353", margin: "0 0 10px" }}>{e.bio}</p>
              <Link href="/answers" style={{ color: "#16785F", fontWeight: 700, fontSize: 13, textDecoration: "none" }}>
                {e.answered > 0 ? `${e.answered} answers published →` : "Read the answers →"}
              </Link>
            </div>
          </div>
        ))}
      </div>

      <div style={{ background: "#E6F0F8", border: "1px solid #C8DCEE", borderRadius: 20, padding: 28, textAlign: "center" }}>
        <div className="disp" style={{ fontSize: 22, color: "#15342B", fontWeight: 700, marginBottom: 6 }}>
          Are you an Idaho clinician?
        </div>
        <p style={{ fontSize: 14.5, color: "#5A6470", margin: "0 0 18px" }}>
          Answer the questions you choose and build trust in your community.
        </p>
        <Link
          href="/partners/clinic"
          style={{ background: "#2E6DA4", color: "#fff", border: "none", padding: "13px 26px", borderRadius: 12, fontWeight: 700, fontSize: 15, textDecoration: "none", display: "inline-block" }}
        >
          Join the network
        </Link>
      </div>
    </div>
  );
}
