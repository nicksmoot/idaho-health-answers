import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { buildPackage, siteUrl } from "@/lib/syndication";
import { formatDate } from "@/lib/format";

export const metadata: Metadata = { title: "Newsroom package", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function NewsroomPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const partner = await prisma.newspaperPartner.findUnique({ where: { feedToken: token } });
  if (!partner) notFound();

  const articles = await prisma.article.findMany({
    where: { status: "published" },
    orderBy: { publishedAt: "desc" },
    take: 20,
  });
  const base = siteUrl();

  return (
    <div style={{ minHeight: "100vh", background: "#FBF6EC" }}>
      <div style={{ background: "#15342B", color: "#fff" }}>
        <div style={{ maxWidth: 860, margin: "0 auto", padding: "26px 24px" }}>
          <div style={{ fontSize: 12, letterSpacing: ".14em", textTransform: "uppercase", color: "#7FD0BC", fontWeight: 700, marginBottom: 8 }}>
            Idaho Health Answers · Newsroom
          </div>
          <h1 className="disp" style={{ fontSize: 26, fontWeight: 700, margin: 0, letterSpacing: "-.02em" }}>
            Weekly columns for {partner.name}
          </h1>
          <p style={{ fontSize: 14, color: "#B7D6CC", margin: "8px 0 0", lineHeight: 1.5 }}>
            Finished, ready-to-run health columns — print and web. New columns arrive here automatically and by email.
          </p>
          <div style={{ marginTop: 14, display: "flex", gap: 16, flexWrap: "wrap", fontSize: 12.5 }}>
            <a href={`${base}/feed/${token}`} style={{ color: "#BFE3D6" }}>RSS feed</a>
            <a href={`${base}/api/newspapers/${token}`} style={{ color: "#BFE3D6" }}>JSON feed</a>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 860, margin: "0 auto", padding: "28px 24px 60px", display: "flex", flexDirection: "column", gap: 20 }}>
        {articles.map((a) => {
          const pkg = buildPackage(a);
          return (
            <div key={a.id} style={{ background: "#fff", border: "1px solid #EADFCB", borderRadius: 18, padding: 24 }}>
              <div style={{ fontSize: 12, color: "#8A8270", marginBottom: 8 }}>
                {a.topic} · Published {formatDate(a.publishedAt)}
              </div>
              <h2 className="disp" style={{ fontSize: 22, color: "#15342B", fontWeight: 700, margin: "0 0 4px", letterSpacing: "-.01em" }}>
                {a.title}
              </h2>
              <div style={{ fontSize: 13, color: "#6A6353", marginBottom: 14 }}>{pkg.byline}</div>

              <div style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: "6px 14px", fontSize: 13.5, color: "#3D4A40", marginBottom: 16 }}>
                <Meta label="Print headline" value={pkg.printHeadline} />
                <Meta label="Pull quote" value={pkg.pullQuote} />
                <Meta label="50-word" value={pkg.summary50} />
              </div>

              <details style={{ marginBottom: 16 }}>
                <summary style={{ cursor: "pointer", fontSize: 13, fontWeight: 700, color: "#16785F" }}>Preview column text</summary>
                <pre style={{ whiteSpace: "pre-wrap", fontFamily: "inherit", fontSize: 13.5, lineHeight: 1.6, color: "#3D4A40", background: "#FBF6EC", borderRadius: 12, padding: 16, marginTop: 10 }}>
                  {pkg.columnText}
                  {"\n\n"}
                  {pkg.sponsorBox}
                </pre>
              </details>

              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                <Download href={`/api/package/${a.slug}?format=html`} label="Web HTML" primary />
                <Download href={`/api/package/${a.slug}?format=doc`} label="Word (.doc)" />
                <Download href={`/api/package/${a.slug}?format=txt`} label="Plain text" />
                <Download href={`/newsroom/${token}/print/${a.slug}`} label="Print view" newTab />
                <Download href={`/answers/${a.slug}`} label="View online" newTab />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <>
      <span style={{ color: "#A79F8C" }}>{label}</span>
      <span>{value}</span>
    </>
  );
}

function Download({ href, label, primary, newTab }: { href: string; label: string; primary?: boolean; newTab?: boolean }) {
  return (
    <a
      href={href}
      {...(newTab ? { target: "_blank", rel: "noreferrer" } : {})}
      style={{
        background: primary ? "#16785F" : "#F1EEE4",
        color: primary ? "#fff" : "#3D4A40",
        border: "none",
        fontSize: 13,
        fontWeight: 700,
        padding: "9px 14px",
        borderRadius: 9,
        textDecoration: "none",
      }}
    >
      {label}
    </a>
  );
}
