import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getArticleBySlug, getRelated } from "@/lib/queries";
import { prisma } from "@/lib/db";
import { topicTag } from "@/lib/content";
import { formatDate } from "@/lib/format";
import { sponsor, sponsorSuffix, sponsorTheme } from "@/lib/sponsor";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const a = await getArticleBySlug(slug);
  if (!a) return { title: "Answer not found" };
  return {
    title: a.title,
    description: a.shortAnswer,
    openGraph: { title: a.title, description: a.shortAnswer, type: "article" },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = await getArticleBySlug(slug);
  if (!a) notFound();

  const related = await getRelated(slug, 2);
  // Awaited: on serverless, un-awaited work is killed when the response ends.
  await prisma.article.update({ where: { slug }, data: { reads: { increment: 1 } } }).catch(() => {});

  const [tagBg, tagFg] = topicTag(a.topic);

  return (
    <div className="container-x" style={{ maxWidth: 780, paddingTop: 30, paddingBottom: 60 }}>
      <Link href="/answers" style={{ color: "#16785F", fontWeight: 700, fontSize: 13.5, textDecoration: "none", display: "inline-block", marginBottom: 22 }}>
        ← All answers
      </Link>

      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
        <span style={{ background: tagBg, color: tagFg, fontSize: 12, fontWeight: 700, padding: "5px 12px", borderRadius: 20 }}>
          {a.topic}
        </span>
        {(a.helpful > 0 || a.reads > 0) && (
          <span style={{ fontSize: 12.5, color: "#A79F8C" }}>
            {a.helpful > 0 && <>▲ {a.helpful.toLocaleString()} found this helpful</>}
            {a.helpful > 0 && a.reads > 0 && " · "}
            {a.reads > 0 && <>{a.reads.toLocaleString()} reads</>}
          </span>
        )}
      </div>

      <h1
        className="disp h-art text-balance"
        style={{ fontWeight: 700, lineHeight: 1.08, color: "#15342B", margin: "0 0 18px", letterSpacing: "-.02em" }}
      >
        {a.title}
      </h1>

      <div style={{ display: "flex", alignItems: "center", gap: 12, borderBottom: "1px solid #EADFCB", paddingBottom: 20, marginBottom: 26 }}>
        <span
          style={{
            width: 46,
            height: 46,
            borderRadius: "50%",
            background: a.color,
            color: "#fff",
            fontSize: 15,
            fontWeight: 700,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flex: "none",
          }}
        >
          {a.initials}
        </span>
        <div style={{ fontSize: 14, lineHeight: 1.35 }}>
          <div style={{ fontWeight: 700, color: "#15342B" }}>
            {a.expertName}
            {a.expertCredentials ? `, ${a.expertCredentials}` : ""}
          </div>
          <div style={{ color: "#8A8270" }}>
            {a.org}
            <span style={{ color: "#2F6E8F", fontWeight: 700 }}>{sponsorSuffix(a.org)}</span> · Published in {a.paperName},{" "}
            {formatDate(a.publishedAt)}
          </div>
        </div>
      </div>

      <div style={{ background: "#FBF1DC", borderRadius: 16, padding: "20px 22px", marginBottom: 28 }}>
        <div style={{ fontSize: 11.5, letterSpacing: ".12em", textTransform: "uppercase", color: "#9A6A18", fontWeight: 700, marginBottom: 8 }}>
          The question
        </div>
        <p style={{ margin: 0, fontSize: 18, lineHeight: 1.5, color: "#4A4636", fontStyle: "italic" }}>“{a.question}”</p>
      </div>

      <div style={{ fontSize: 11.5, letterSpacing: ".12em", textTransform: "uppercase", color: "#16785F", fontWeight: 700, marginBottom: 8 }}>
        The short answer
      </div>
      <p style={{ fontSize: 19, lineHeight: 1.6, color: "#28302A", margin: "0 0 30px", fontWeight: 500 }}>{a.shortAnswer}</p>

      <div className="disp" style={{ fontSize: 22, color: "#15342B", fontWeight: 700, margin: "0 0 14px", letterSpacing: "-.01em" }}>
        What you can do next
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 32 }}>
        {a.nextSteps.map((t, i) => (
          <div key={i} style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
            <span
              style={{
                flex: "none",
                width: 28,
                height: 28,
                borderRadius: "50%",
                background: "#16785F",
                color: "#fff",
                fontSize: 13,
                fontWeight: 700,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {i + 1}
            </span>
            <p style={{ margin: "2px 0 0", fontSize: 16, lineHeight: 1.55, color: "#3D4A40" }}>{t}</p>
          </div>
        ))}
      </div>

      <div style={{ background: "#FCEAE3", border: "1px solid #F2C5B3", borderRadius: 16, padding: "18px 20px", marginBottom: 24 }}>
        <div className="disp" style={{ fontWeight: 700, color: "#B33A1E", fontSize: 15, marginBottom: 6 }}>
          🚨 When to seek urgent care
        </div>
        <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.6, color: "#774436" }}>{a.urgentCare}</p>
      </div>

      <div style={{ background: `linear-gradient(120deg,${sponsorTheme.soft},#FBF4EE)`, border: `1px solid ${sponsorTheme.line}`, borderRadius: 16, padding: "20px 22px", marginBottom: 30 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
          <span className="disp" style={{ fontWeight: 700, fontSize: 15, color: sponsorTheme.accent }}>
            {sponsor.enabled ? sponsor.name : "Resources"}
          </span>
          {sponsor.enabled && (
            <span style={{ fontSize: 11, letterSpacing: ".1em", textTransform: "uppercase", color: sponsorTheme.muted, fontWeight: 700 }}>
              &amp; next steps
            </span>
          )}
        </div>
        <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.6, color: sponsorTheme.text }}>
          {a.sponsorNote}
          {sponsor.enabled && sponsor.phone ? (
            <>
              {" "}
              · <strong>Member Support {sponsor.phone}</strong>
            </>
          ) : (
            <>
              {" "}
              · <strong>Idaho CareLine: dial 2-1-1</strong>
            </>
          )}
        </p>
      </div>

      <div style={{ borderTop: "1px solid #EADFCB", paddingTop: 18, marginBottom: 30, fontSize: 13, lineHeight: 1.6, color: "#8A8270" }}>
        This answer is general health education and not personal medical advice. It doesn’t replace your doctor. If your
        situation is urgent, call 911 or contact a provider.
      </div>

      {related.length > 0 && (
        <>
          <div className="disp" style={{ fontSize: 22, color: "#15342B", fontWeight: 700, margin: "0 0 16px", letterSpacing: "-.01em" }}>
            Related answers
          </div>
          <div className="grid-2" style={{ marginBottom: 34 }}>
            {related.map((r) => {
              const [rBg, rFg] = topicTag(r.topic);
              return (
                <Link
                  key={r.id}
                  href={`/answers/${r.slug}`}
                  style={{ background: "#fff", border: "1px solid #EADFCB", borderRadius: 16, padding: 18, textDecoration: "none", display: "block" }}
                >
                  <span style={{ background: rBg, color: rFg, fontSize: 11, fontWeight: 700, padding: "4px 10px", borderRadius: 20 }}>
                    {r.topic}
                  </span>
                  <div className="disp" style={{ fontSize: 17, lineHeight: 1.2, color: "#15342B", fontWeight: 600, marginTop: 10 }}>
                    {r.title}
                  </div>
                </Link>
              );
            })}
          </div>
        </>
      )}

      <div style={{ background: "#15342B", borderRadius: 20, padding: 30, textAlign: "center" }}>
        <div className="disp" style={{ fontSize: 24, color: "#fff", fontWeight: 700, marginBottom: 6, letterSpacing: "-.01em" }}>
          Have a question of your own?
        </div>
        <p style={{ fontSize: 14.5, color: "#9BC4B6", margin: "0 0 18px" }}>Ask it anonymously — it might be next week’s answer.</p>
        <Link
          href="/ask"
          style={{ background: "#EC6B3E", color: "#fff", border: "none", padding: "13px 26px", borderRadius: 12, fontWeight: 700, fontSize: 15, textDecoration: "none", display: "inline-block" }}
        >
          Ask a Question
        </Link>
      </div>
    </div>
  );
}
