import Link from "next/link";
import Image from "next/image";
import HeroAsk from "@/components/HeroAsk";
import AnswerCard from "@/components/AnswerCard";
import EmergencyBlock from "@/components/EmergencyBlock";
import { getTrending, getNewspapers } from "@/lib/queries";
import { prisma } from "@/lib/db";
import { RESOURCE_TOOLS, STEPS } from "@/lib/content";
import { sponsor, sponsorSuffix, sponsorTheme } from "@/lib/sponsor";

// Render per-request: home shows live data and must not require a DB at build time.
export const dynamic = "force-dynamic";

const eyebrow = (color: string): React.CSSProperties => ({
  fontSize: 12.5,
  letterSpacing: ".14em",
  textTransform: "uppercase",
  color,
  fontWeight: 700,
  marginBottom: 8,
});

export default async function HomePage() {
  const [trending, newspapers, articleCount, expertCount] = await Promise.all([
    getTrending(3),
    getNewspapers(),
    prisma.article.count({ where: { status: "published" } }),
    prisma.expert.count(),
  ]);

  // Live, honest numbers — never a marketing claim the database can't back up.
  const heroStats = [
    { n: articleCount.toLocaleString(), label: articleCount === 1 ? "Question answered" : "Questions answered" },
    { n: expertCount.toLocaleString(), label: expertCount === 1 ? "Idaho clinician" : "Idaho clinicians" },
    { n: newspapers.length.toLocaleString(), label: newspapers.length === 1 ? "Anchor newspaper" : "Anchor newspapers" },
    { n: "100%", label: "Free & anonymous" },
  ];
  const spotlight = trending[0];

  const ctaTrio = [
    { icon: "💬", title: "Residents", body: "Have a health question you’ve wondered about? Ask it anonymously — you might help a neighbor too.", cta: "Ask a question", href: "/ask", bg: "#E7F1EA", bd: "#CDE3D8", btnBg: "#16785F" },
    { icon: "📰", title: "Newspapers", body: "Run a trusted weekly health column with almost no lift — print and web ready, artwork included.", cta: "Partner your paper", href: "/partners/newspaper", bg: "#FBEFD8", bd: "#EAD6A6", btnBg: "#9A6A18" },
    { icon: "🩺", title: "Clinics & Doctors", body: "Answer the questions you choose, build community trust, and highlight your clinic’s services.", cta: "Join the network", href: "/partners/clinic", bg: "#E6F0F8", bd: "#C8DCEE", btnBg: "#2E6DA4" },
  ];

  return (
    <div>
      {/* HERO */}
      <section style={{ position: "relative", overflow: "hidden" }}>
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(1100px 500px at 78% -8%,#E7F1EA 0%,rgba(231,241,234,0) 60%),radial-gradient(700px 380px at 8% 110%,#FBE6D6 0%,rgba(251,230,214,0) 55%)",
          }}
        />
        <div className="container-x hero-grid" style={{ position: "relative", paddingTop: 56, paddingBottom: 14 }}>
          <div>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: "#fff",
                border: "1px solid #E3D9C5",
                padding: "6px 13px 6px 8px",
                borderRadius: 30,
                fontSize: 12.5,
                fontWeight: 600,
                color: "#16785F",
                marginBottom: 22,
                boxShadow: "0 2px 8px rgba(20,52,43,.05)",
              }}
            >
              <span style={{ background: "#E7F1EA", borderRadius: 20, padding: "2px 9px", fontSize: 11 }}>NEW</span> Your
              neighbors are asking great questions →
            </div>
            <h1
              className="disp h-hero text-balance"
              style={{ fontWeight: 700, lineHeight: 1.02, letterSpacing: "-.03em", color: "#15342B", margin: "0 0 20px" }}
            >
              Real questions. <span style={{ color: "#16785F" }}>Real answers</span> from Idaho health experts.
            </h1>
            <p style={{ fontSize: 18, lineHeight: 1.6, color: "#55503F", margin: "0 0 28px", maxWidth: "33em" }}>
              Think of it as a town square for health. Ask anything — anonymously — and local doctors and clinics answer
              in plain language, published free across Idaho.
            </p>
            <HeroAsk />
          </div>

          {/* hero visual */}
          <div className="hero-art" style={{ position: "relative" }}>
            <div
              style={{
                background: "#fff",
                border: "1px solid #E3D9C5",
                borderRadius: 24,
                padding: 10,
                boxShadow: "0 24px 60px rgba(20,52,43,.14)",
                transform: "rotate(1.2deg)",
              }}
            >
              <Image
                src="/hero.webp"
                alt="Idaho community health"
                width={520}
                height={300}
                priority
                style={{ display: "block", width: "100%", height: 300, objectFit: "cover", borderRadius: 16 }}
              />
            </div>
            {/* floating answer card — spotlights the top real answer from the database */}
            {spotlight && (
              <div
                style={{
                  position: "absolute",
                  left: -26,
                  bottom: -26,
                  background: "#fff",
                  border: "1px solid #E3D9C5",
                  borderRadius: 16,
                  padding: "14px 16px",
                  boxShadow: "0 16px 40px rgba(20,52,43,.16)",
                  width: 236,
                  transform: "rotate(-2deg)",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 9, marginBottom: 8 }}>
                  <span
                    style={{
                      width: 30,
                      height: 30,
                      borderRadius: "50%",
                      background: spotlight.color,
                      color: "#fff",
                      fontSize: 12,
                      fontWeight: 700,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {spotlight.initials}
                  </span>
                  <div style={{ fontSize: 11.5, lineHeight: 1.25 }}>
                    <div style={{ fontWeight: 700, color: "#15342B" }}>{spotlight.expertName}</div>
                    <div style={{ color: "#8A8270" }}>
                      {spotlight.org.split(",")[0]}
                      {sponsor.enabled && (
                        <span style={{ color: sponsorTheme.accent, fontWeight: 700 }}>{sponsorSuffix(spotlight.org)}</span>
                      )}
                    </div>
                  </div>
                  <span style={{ marginLeft: "auto", color: "#16785F", fontSize: 16 }}>✓</span>
                </div>
                <div style={{ fontSize: 12.5, color: "#55503F", lineHeight: 1.4 }}>“{spotlight.title}”</div>
              </div>
            )}
            {/* floating topic chip — live count, always true */}
            {articleCount > 0 && (
              <div
                style={{
                  position: "absolute",
                  right: -14,
                  top: -16,
                  background: "#EC6B3E",
                  color: "#fff",
                  borderRadius: 14,
                  padding: "10px 14px",
                  boxShadow: "0 12px 30px rgba(236,107,62,.35)",
                  transform: "rotate(3deg)",
                  fontWeight: 700,
                  fontSize: 13,
                }}
              >
                {articleCount.toLocaleString()} answer{articleCount === 1 ? "" : "s"} &amp; counting
              </div>
            )}
          </div>
        </div>

        {/* stat ribbon */}
        <div className="container-x" style={{ position: "relative", paddingBottom: 40 }}>
          <div className="stat-grid" style={{ background: "#15342B", borderRadius: 18, padding: "22px 30px" }}>
            {heroStats.map((s) => (
              <div key={s.label} style={{ textAlign: "center" }}>
                <div className="disp" style={{ fontSize: 30, fontWeight: 700, color: "#fff", lineHeight: 1 }}>
                  {s.n}
                </div>
                <div style={{ fontSize: 12.5, color: "#9BC4B6", marginTop: 6 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRENDING */}
      <section className="container-x" style={{ paddingTop: 18, paddingBottom: 20 }}>
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: 16,
            marginBottom: 22,
            flexWrap: "wrap",
          }}
        >
          <div>
            <div style={eyebrow("#EC6B3E")}>🔥 Trending this week</div>
            <h2 className="disp h-section" style={{ color: "#15342B", margin: 0, fontWeight: 700, letterSpacing: "-.02em" }}>
              Questions Idahoans are asking
            </h2>
          </div>
          <Link
            href="/answers"
            style={{
              background: "#fff",
              border: "1px solid #E3D9C5",
              color: "#15342B",
              padding: "11px 18px",
              borderRadius: 11,
              fontWeight: 700,
              fontSize: 14,
              textDecoration: "none",
            }}
          >
            Browse all answers →
          </Link>
        </div>
        <div className="grid-3">
          {trending.map((a) => (
            <AnswerCard key={a.id} a={a} />
          ))}
        </div>
      </section>

      {/* MISSION */}
      <section className="container-x" style={{ paddingTop: 30, paddingBottom: 8 }}>
        <div
          className="mission-grid"
          style={{
            background: "#fff",
            border: "1px solid #EADFCB",
            borderRadius: 26,
            padding: 40,
            boxShadow: "0 2px 12px rgba(20,52,43,.04)",
          }}
        >
          <div>
            <div style={eyebrow("#EC6B3E")}>A community-led project</div>
            <h2
              className="disp h-net text-balance"
              style={{ color: "#15342B", margin: "0 0 14px", fontWeight: 700, letterSpacing: "-.02em", lineHeight: 1.1 }}
            >
              Started by Idaho’s newspapers and health clinics — to talk with our communities about what matters.
            </h2>
            <p style={{ fontSize: 16, lineHeight: 1.65, color: "#55503F", margin: 0, maxWidth: "34em" }}>
              This wasn’t built by a tech company. It was started by trusted local newspapers and community health clinics
              who wanted real, plain-language conversations with the people they serve — about the everyday health
              questions that matter most.
            </p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div
              style={{
                background: "#FBEFD8",
                border: "1px solid #EAD6A6",
                borderRadius: 18,
                padding: "20px 22px",
                display: "flex",
                gap: 15,
                alignItems: "flex-start",
              }}
            >
              <span
                style={{
                  flex: "none",
                  width: 46,
                  height: 46,
                  borderRadius: 13,
                  background: "#fff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 23,
                  boxShadow: "0 3px 9px rgba(154,106,24,.14)",
                }}
              >
                📰
              </span>
              <div>
                <div className="disp" style={{ fontWeight: 700, fontSize: 17, color: "#15342B", marginBottom: 3 }}>
                  The newspapers
                </div>
                <div style={{ fontSize: 13.5, lineHeight: 1.5, color: "#7A5A18" }}>
                  Bring the questions — and the conversation — to every kitchen table, in print and online.
                </div>
              </div>
            </div>
            <div
              style={{
                background: "#E7F1EA",
                border: "1px solid #CDE3D8",
                borderRadius: 18,
                padding: "20px 22px",
                display: "flex",
                gap: 15,
                alignItems: "flex-start",
              }}
            >
              <span
                style={{
                  flex: "none",
                  width: 46,
                  height: 46,
                  borderRadius: 13,
                  background: "#fff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 23,
                  boxShadow: "0 3px 9px rgba(20,52,43,.1)",
                }}
              >
                🩺
              </span>
              <div>
                <div className="disp" style={{ fontWeight: 700, fontSize: 17, color: "#15342B", marginBottom: 3 }}>
                  The health clinics
                </div>
                <div style={{ fontSize: 13.5, lineHeight: 1.5, color: "#2C5347" }}>
                  Answer with real, licensed Idaho clinicians who know and care for these communities.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="container-x" style={{ paddingTop: 44, paddingBottom: 44 }}>
        <div style={{ background: "#E7F1EA", borderRadius: 26, padding: 40 }}>
          <div style={{ textAlign: "center", marginBottom: 34 }}>
            <div style={{ ...eyebrow("#16785F"), marginBottom: 8 }}>Simple by design</div>
            <h2 className="disp h-section" style={{ color: "#15342B", margin: 0, fontWeight: 700, letterSpacing: "-.02em" }}>
              How it works
            </h2>
          </div>
          <div className="grid-3" style={{ gap: 22 }}>
            {STEPS.map((s) => (
              <div key={s.n} style={{ background: "#fff", borderRadius: 18, padding: "26px 24px", textAlign: "center" }}>
                <div
                  style={{
                    width: 58,
                    height: 58,
                    borderRadius: 18,
                    background: s.bg,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 26,
                    margin: "0 auto 16px",
                  }}
                >
                  {s.icon}
                </div>
                <div
                  style={{
                    fontSize: 12,
                    letterSpacing: ".1em",
                    textTransform: "uppercase",
                    color: "#A79F8C",
                    fontWeight: 700,
                    marginBottom: 6,
                  }}
                >
                  Step {s.n}
                </div>
                <div className="disp" style={{ fontSize: 19, fontWeight: 600, color: "#15342B", marginBottom: 8 }}>
                  {s.title}
                </div>
                <p style={{ fontSize: 14, lineHeight: 1.55, color: "#6A6353", margin: 0 }}>{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEWSPAPER SHOWCASE */}
      <section className="container-x" style={{ paddingTop: 24, paddingBottom: 8 }}>
        <div style={{ textAlign: "center", marginBottom: 24 }}>
          <div style={eyebrow("#EC6B3E")}>Published across Idaho</div>
          <h2
            className="disp h-section"
            style={{ color: "#15342B", margin: "0 0 8px", fontWeight: 700, letterSpacing: "-.02em" }}
          >
            Our anchor newspaper partners
          </h2>
          <p style={{ fontSize: 15, color: "#6A6353", margin: "0 auto", maxWidth: "40em" }}>
            Every answer reaches readers through trusted local papers — in print and online.
          </p>
        </div>
        <div className="paper-grid">
          {newspapers.map((n) => (
            <div
              key={n.id}
              style={{
                background: "#fff",
                border: "1px solid #EADFCB",
                borderRadius: 16,
                padding: 26,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 14,
                minHeight: 128,
              }}
            >
              {n.logo && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={n.logo} alt={n.name} style={{ maxWidth: "78%", maxHeight: 46, objectFit: "contain" }} />
              )}
              <span style={{ fontSize: 12, color: "#8A8270" }}>{n.market}</span>
            </div>
          ))}
          <Link
            href="/partners/newspaper"
            style={{
              background: "#FBEFD8",
              border: "1.5px dashed #E0B86A",
              borderRadius: 16,
              padding: 26,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
              minHeight: 128,
              textDecoration: "none",
            }}
          >
            <span style={{ fontSize: 26 }}>📰</span>
            <span className="disp" style={{ fontWeight: 700, color: "#9A6A18", fontSize: 15, textAlign: "center" }}>
              Add your paper
            </span>
            <span style={{ fontSize: 12, color: "#B08A40" }}>Become a partner →</span>
          </Link>
        </div>
      </section>

      {/* CLINIC NETWORK BAND */}
      <section className="container-x" style={{ paddingTop: 30, paddingBottom: 8 }}>
        <div className="net-grid" style={{ background: "#15342B", borderRadius: 26, padding: 44, color: "#fff" }}>
          <div>
            <div style={eyebrow("#7FD0BC")}>Answered by Idaho’s clinic network</div>
            <h2
              className="disp h-net"
              style={{ fontWeight: 700, letterSpacing: "-.02em", margin: "0 0 14px", lineHeight: 1.08 }}
            >
              Anchored by Heritage Health, powered by community clinics statewide.
            </h2>
            <p style={{ fontSize: 15.5, lineHeight: 1.6, color: "#B7D6CC", margin: "0 0 24px" }}>
              Our answers come from real, licensed Idaho clinicians at community health centers — in partnership with the
              Idaho Community Health Center Association.
            </p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Link
                href="/network"
                style={{
                  background: "#fff",
                  color: "#15342B",
                  border: "none",
                  padding: "12px 20px",
                  borderRadius: 11,
                  fontWeight: 700,
                  fontSize: 14.5,
                  textDecoration: "none",
                }}
              >
                Meet the clinics &amp; experts
              </Link>
              <Link
                href="/partners/clinic"
                style={{
                  background: "rgba(255,255,255,.12)",
                  color: "#fff",
                  border: "1px solid rgba(255,255,255,.25)",
                  padding: "12px 20px",
                  borderRadius: 11,
                  fontWeight: 700,
                  fontSize: 14.5,
                  textDecoration: "none",
                }}
              >
                Join as a provider
              </Link>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ background: "#fff", borderRadius: 16, padding: 20, display: "flex", alignItems: "center", gap: 16 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logos/heritage-health.png" alt="Heritage Health" style={{ height: 48, objectFit: "contain" }} />
              <div style={{ fontSize: 12.5, color: "#15342B" }}>
                <span
                  style={{
                    background: "#E7F1EA",
                    color: "#16785F",
                    fontWeight: 700,
                    padding: "2px 9px",
                    borderRadius: 20,
                    fontSize: 11,
                  }}
                >
                  ANCHOR PARTNER
                </span>
                <div style={{ marginTop: 6, color: "#6A6353" }}>Coeur d’Alene, Idaho</div>
              </div>
            </div>
            <div style={{ background: "#fff", borderRadius: 16, padding: 20, display: "flex", alignItems: "center", gap: 16 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logos/ichca.png" alt="Idaho Community Health Center Association" style={{ height: 52, objectFit: "contain" }} />
              <div style={{ fontSize: 12.5, color: "#6A6353" }}>Statewide network of community health centers</div>
            </div>
          </div>
        </div>
      </section>

      {/* RESOURCES & TOOLS BAND */}
      <section className="container-x" style={{ paddingTop: 34, paddingBottom: 34 }}>
        <div
          style={{
            background: `linear-gradient(120deg,${sponsorTheme.soft},#FBF4EE)`,
            border: `1px solid ${sponsorTheme.line}`,
            borderRadius: 26,
            padding: 38,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap", marginBottom: 8 }}>
            <span style={{ fontSize: 12.5, letterSpacing: ".12em", textTransform: "uppercase", color: sponsorTheme.accent, fontWeight: 700 }}>
              Tools &amp; resources
              {sponsor.enabled ? ", presented by" : ""}
            </span>
            {sponsor.enabled && (
              <span className="disp" style={{ fontWeight: 700, fontSize: 22, color: sponsorTheme.accent }}>
                {sponsor.name} <span style={{ fontSize: 16 }}>♥</span>
              </span>
            )}
          </div>
          <h2
            className="disp h-section"
            style={{ color: sponsorTheme.text, margin: "0 0 10px", fontWeight: 700, letterSpacing: "-.02em", maxWidth: "18em" }}
          >
            Real help, beyond the answer.
          </h2>
          <p style={{ fontSize: 15.5, lineHeight: 1.6, color: sponsorTheme.muted, margin: "0 0 22px", maxWidth: "42em" }}>
            {sponsor.enabled
              ? `${sponsor.name} is our founding partner — the reason every answer comes with a next step. `
              : "Every answer comes with a next step. "}
            Find care, understand coverage, get a ride, or talk to a nurse — free or low-cost, right here in Idaho.
          </p>
          <div className="grid-4">
            {RESOURCE_TOOLS.slice(0, 4).map((t) => (
              <Link
                key={t.title}
                href="/resources"
                style={{
                  textAlign: "left",
                  background: "#fff",
                  border: `1px solid ${sponsorTheme.line}`,
                  borderRadius: 16,
                  padding: 20,
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                  textDecoration: "none",
                }}
              >
                <span
                  style={{
                    width: 46,
                    height: 46,
                    borderRadius: 13,
                    background: sponsorTheme.soft,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 22,
                  }}
                >
                  {t.icon}
                </span>
                <span className="disp" style={{ fontWeight: 600, fontSize: 16, color: sponsorTheme.text }}>
                  {t.title}
                </span>
                <span style={{ fontSize: 13, color: sponsorTheme.muted, lineHeight: 1.45 }}>{t.body}</span>
              </Link>
            ))}
          </div>
          <Link
            href="/resources"
            style={{
              display: "inline-block",
              marginTop: 20,
              background: sponsorTheme.accent,
              color: "#fff",
              border: "none",
              padding: "12px 22px",
              borderRadius: 11,
              fontWeight: 700,
              fontSize: 14.5,
              textDecoration: "none",
            }}
          >
            Explore all resources →
          </Link>
        </div>
      </section>

      {/* CTA TRIO */}
      <section className="container-x" style={{ paddingTop: 8, paddingBottom: 20 }}>
        <div style={{ textAlign: "center", marginBottom: 24 }}>
          <h2 className="disp h-section" style={{ color: "#15342B", margin: "0 0 6px", fontWeight: 700, letterSpacing: "-.02em" }}>
            Be part of it
          </h2>
          <p style={{ fontSize: 15, color: "#6A6353", margin: 0 }}>Three ways Idahoans build this together.</p>
        </div>
        <div className="grid-3">
          {ctaTrio.map((c) => (
            <div
              key={c.title}
              style={{
                background: c.bg,
                border: `1px solid ${c.bd}`,
                borderRadius: 20,
                padding: 28,
                display: "flex",
                flexDirection: "column",
              }}
            >
              <span
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: 15,
                  background: "#fff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 26,
                  marginBottom: 16,
                  boxShadow: "0 4px 12px rgba(20,52,43,.06)",
                }}
              >
                {c.icon}
              </span>
              <div className="disp" style={{ fontSize: 20, fontWeight: 700, color: "#15342B", marginBottom: 8, letterSpacing: "-.01em" }}>
                {c.title}
              </div>
              <p style={{ fontSize: 14, lineHeight: 1.55, color: "#5A5443", margin: "0 0 20px", flex: 1 }}>{c.body}</p>
              <Link
                href={c.href}
                style={{
                  background: c.btnBg,
                  color: "#fff",
                  border: "none",
                  padding: "12px 18px",
                  borderRadius: 11,
                  fontWeight: 700,
                  fontSize: 14.5,
                  alignSelf: "flex-start",
                  textDecoration: "none",
                }}
              >
                {c.cta} →
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* EMERGENCY */}
      <section className="container-x" style={{ paddingTop: 8, paddingBottom: 56 }}>
        <EmergencyBlock />
      </section>
    </div>
  );
}
