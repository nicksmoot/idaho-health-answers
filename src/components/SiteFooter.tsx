import Link from "next/link";
import { sponsor } from "@/lib/sponsor";

const linkStyle: React.CSSProperties = {
  background: "none",
  border: "none",
  color: "#BFE3D6",
  textAlign: "left",
  padding: 0,
  textDecoration: "none",
  fontSize: 13.5,
};
const headStyle: React.CSSProperties = {
  fontSize: 11,
  letterSpacing: ".14em",
  textTransform: "uppercase",
  color: "#5E8579",
  fontWeight: 700,
  marginBottom: 12,
};

export default function SiteFooter() {
  return (
    <footer style={{ background: "#0E2A22", color: "#9BC4B6" }}>
      <div className="footer-grid" style={{ maxWidth: 1180, margin: "0 auto", padding: "46px 24px 30px", gap: 30 }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 11, marginBottom: 14 }}>
            <span
              style={{
                flex: "none",
                width: 38,
                height: 38,
                borderRadius: 12,
                background: "linear-gradient(140deg,#16785F,#0E5444)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <span className="disp" style={{ color: "#fff", fontSize: 20, fontWeight: 800 }}>
                ?
              </span>
            </span>
            <span className="disp" style={{ fontWeight: 700, fontSize: 18, color: "#fff" }}>
              Idaho Health Answers
            </span>
          </div>
          <p style={{ fontSize: 13, lineHeight: 1.6, margin: "0 0 16px", maxWidth: "28em", color: "#7FA89A" }}>
            A nonprofit community health project. General health education — not a diagnosis, and never a replacement for
            your own doctor.
          </p>
          {sponsor.enabled ? (
            <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12.5, color: "#7FA89A" }}>
              Presented with support from{" "}
              <span className="disp" style={{ fontWeight: 700, color: "#DCEFE8" }}>
                {sponsor.name}
              </span>
            </div>
          ) : (
            <Link href="/partners" style={{ fontSize: 12.5, color: "#8FD3BE", textDecoration: "none", fontWeight: 600 }}>
              Become a founding sponsor →
            </Link>
          )}
        </div>
        <div>
          <div style={headStyle}>Explore</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
            <Link href="/ask" style={linkStyle}>Ask a Question</Link>
            <Link href="/answers" style={linkStyle}>Browse Answers</Link>
            <Link href="/network" style={linkStyle}>Clinic Network</Link>
            <Link href="/resources" style={linkStyle}>Resources &amp; Tools</Link>
          </div>
        </div>
        <div>
          <div style={headStyle}>Partner with us</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
            <Link href="/partners/newspaper" style={linkStyle}>Newspapers</Link>
            <Link href="/partners/clinic" style={linkStyle}>Clinics &amp; doctors</Link>
            <Link href="/about" style={linkStyle}>About the project</Link>
            <Link href="/feed.xml" style={linkStyle}>Content feed (RSS)</Link>
          </div>
        </div>
        <div>
          <div style={headStyle}>In an emergency</div>
          <p style={{ fontSize: 13.5, lineHeight: 1.6, margin: 0, color: "#BFE3D6" }}>
            Call <strong style={{ color: "#fff" }}>911</strong>
            <br />
            Mental health crisis: <strong style={{ color: "#fff" }}>988</strong>
          </p>
        </div>
      </div>
      <div style={{ borderTop: "1px solid #1A3A30" }}>
        <div
          className="footer-legal"
          style={{
            maxWidth: 1180,
            margin: "0 auto",
            padding: "14px 24px",
            fontSize: 12,
            color: "#5E8579",
            display: "flex",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 8,
          }}
        >
          <span>© 2026 Innovation Collective · A community health project</span>
          <span>Anchor partners: Heritage Health · Idaho Statesman · Lewiston Tribune · Coeur d’Alene Press</span>
        </div>
      </div>
    </footer>
  );
}
