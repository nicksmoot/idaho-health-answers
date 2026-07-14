import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { buildPackage } from "@/lib/syndication";
import { formatDate } from "@/lib/format";
import { sponsor } from "@/lib/sponsor";

export const dynamic = "force-dynamic";

export default async function PrintView({ params }: { params: Promise<{ token: string; slug: string }> }) {
  const { token, slug } = await params;
  const partner = await prisma.newspaperPartner.findUnique({ where: { feedToken: token } });
  const article = await prisma.article.findUnique({ where: { slug } });
  if (!partner || !article || article.status !== "published") notFound();

  const pkg = buildPackage(article);
  const steps: string[] = (() => {
    try {
      return JSON.parse(article.nextSteps);
    } catch {
      return [];
    }
  })();

  return (
    <div style={{ background: "#fff", color: "#111", fontFamily: "Georgia, 'Times New Roman', serif", maxWidth: 680, margin: "0 auto", padding: "40px 32px", lineHeight: 1.6 }}>
      <div style={{ fontSize: 11, letterSpacing: ".1em", textTransform: "uppercase", color: "#2F6E8F", fontWeight: 700 }}>
        Idaho Health Answers · {article.topic} · for {partner.name}
      </div>
      <h1 style={{ fontSize: 30, lineHeight: 1.12, margin: "8px 0 6px" }}>{article.title}</h1>
      <div style={{ fontSize: 13, color: "#555", marginBottom: 20 }}>
        {pkg.byline} · {formatDate(article.publishedAt)}
      </div>
      <p style={{ fontStyle: "italic", background: "#f6f2e8", padding: "12px 16px", borderRadius: 6 }}>“{article.question}”</p>
      <p style={{ fontSize: 18, fontWeight: 600 }}>{article.shortAnswer}</p>
      <h3 style={{ marginBottom: 6 }}>What you can do next</h3>
      <ol style={{ marginTop: 0 }}>
        {steps.map((s, i) => (
          <li key={i} style={{ marginBottom: 4 }}>
            {s}
          </li>
        ))}
      </ol>
      <p style={{ background: "#fbeae3", padding: "12px 16px", borderRadius: 6 }}>
        <strong>When to seek urgent care:</strong> {article.urgentCare}
      </p>
      <p style={{ background: "#eaf1f5", padding: "12px 16px", borderRadius: 6 }}>
        <strong>{sponsor.enabled ? `${sponsor.name} Resources` : "Resources & next steps"}:</strong>{" "}
        {article.sponsorNote}
        {sponsor.enabled && sponsor.phone ? ` · Member Support ${sponsor.phone}` : " · Idaho CareLine: dial 2-1-1"}
      </p>
      <p style={{ fontSize: 12, color: "#666", borderTop: "1px solid #ddd", paddingTop: 12 }}>{pkg.disclaimer}</p>
      <p style={{ fontSize: 13 }}>
        <strong>Have a health question?</strong> Ask anonymously at {pkg.submissionUrl}
      </p>
    </div>
  );
}
