import Link from "next/link";
import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { isAdmin } from "@/lib/auth";
import { TOPICS } from "@/lib/content";
import { publishAction } from "../../actions";

export const metadata: Metadata = { title: "Draft & publish", robots: { index: false } };
export const dynamic = "force-dynamic";

const label: React.CSSProperties = { display: "block", fontWeight: 700, fontSize: 13, color: "#15342B", marginBottom: 6, marginTop: 2 };
const field: React.CSSProperties = { width: "100%", border: "1px solid #E3D9C5", borderRadius: 10, padding: 11, fontSize: 14.5, background: "#fff", outline: "none", color: "#1E2620" };

export default async function PublishPage({
  params,
  searchParams,
}: {
  params: Promise<{ questionId: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  if (!(await isAdmin())) redirect("/admin");
  const { questionId } = await params;
  const { error } = await searchParams;
  const q = await prisma.question.findUnique({ where: { id: questionId } });
  if (!q) notFound();

  return (
    <div style={{ maxWidth: 780, margin: "0 auto", padding: "28px 24px 60px" }}>
      <Link href={`/admin?sel=${q.id}`} style={{ color: "#16785F", fontWeight: 700, fontSize: 13.5, textDecoration: "none" }}>
        ← Back to inbox
      </Link>
      <h1 className="disp" style={{ fontSize: 26, color: "#15342B", margin: "12px 0 4px", fontWeight: 700, letterSpacing: "-.02em" }}>
        Draft &amp; publish answer
      </h1>
      <p style={{ fontSize: 14, color: "#8A8270", margin: "0 0 6px" }}>
        Publishing creates the public article <strong>and auto-sends the finished column to every active newspaper
        partner</strong> via email, webhook, and syndication feed.
      </p>
      <div style={{ background: "#FBF1DC", border: "1px solid #EAD6A6", borderRadius: 12, padding: "12px 14px", fontSize: 13, color: "#7A5A18", margin: "12px 0 20px" }}>
        Resident’s question ({q.category || "General"}): “{q.text}”
      </div>

      {error === "1" && (
        <div style={{ background: "#FCEAE3", border: "1px solid #F2C5B3", borderRadius: 10, padding: "11px 14px", fontSize: 13.5, color: "#B33A1E", fontWeight: 600, marginBottom: 16 }}>
          A headline and short answer are required.
        </div>
      )}

      <form action={publishAction} style={{ background: "#fff", border: "1px solid #E6E1D4", borderRadius: 16, padding: 24, display: "flex", flexDirection: "column", gap: 4 }}>
        <input type="hidden" name="questionId" value={q.id} />

        <label style={label}>Headline *</label>
        <input name="title" required placeholder="e.g. Why does my blood sugar spike in the morning?" style={field} />

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
          <div>
            <label style={label}>Topic</label>
            <select name="topic" defaultValue={mapTopic(q.category)} style={field}>
              {TOPICS.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </div>
          <div>
            <label style={label}>Published in (paper)</label>
            <input name="paperName" placeholder="e.g. Idaho Statesman" style={field} />
          </div>
        </div>

        <label style={label}>The question (as printed)</label>
        <textarea name="question" defaultValue={q.text} rows={2} style={{ ...field, resize: "vertical" }} />

        <label style={label}>Short answer *</label>
        <textarea name="shortAnswer" required rows={3} placeholder="A clear, plain-language 2–3 sentence answer." style={{ ...field, resize: "vertical" }} />

        <label style={label}>What you can do next (one step per line)</label>
        <textarea name="nextSteps" rows={4} placeholder={"Check your sugar at bedtime and on waking.\nGo easy on late-night carbs.\nWalk 10–15 minutes after dinner."} style={{ ...field, resize: "vertical" }} />

        <label style={label}>When to seek urgent care</label>
        <textarea name="urgentCare" rows={2} placeholder="Warning signs that mean call 911 or go in now." style={{ ...field, resize: "vertical" }} />

        <label style={label}>Resources &amp; next-steps note</label>
        <textarea name="sponsorNote" rows={2} placeholder="Where readers can find real help on this topic (clinics, programs, navigation)." style={{ ...field, resize: "vertical" }} />

        <div style={{ borderTop: "1px solid #F0ECE0", margin: "12px 0 6px" }} />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
          <div>
            <label style={label}>Answered by (name)</label>
            <input name="expertName" placeholder="e.g. Dr. Jane Smith" style={field} />
          </div>
          <div>
            <label style={label}>Credentials</label>
            <input name="expertCredentials" placeholder="e.g. MD" style={field} />
          </div>
          <div>
            <label style={label}>Organization</label>
            <input name="org" placeholder="e.g. Heritage Health, Coeur d’Alene" style={field} />
          </div>
          <div>
            <label style={label}>Market</label>
            <input name="market" placeholder="e.g. Coeur d’Alene" style={field} />
          </div>
        </div>

        <button style={{ marginTop: 16, background: "#EC6B3E", color: "#fff", border: "none", padding: 15, borderRadius: 12, fontWeight: 700, fontSize: 16 }}>
          Publish &amp; syndicate to newspapers →
        </button>
      </form>
    </div>
  );
}

function mapTopic(category: string | null): string {
  if (!category) return "Diabetes";
  const m = TOPICS.find((t) => t.toLowerCase() === category.toLowerCase());
  if (m) return m;
  if (/heart|pressure/i.test(category)) return "Heart Health";
  if (/mental|anx|depress/i.test(category)) return "Mental Health";
  if (/nutri|food|diet/i.test(category)) return "Nutrition";
  if (/child|family|pedi/i.test(category)) return "Family Health";
  if (/cost|insur|access|transport/i.test(category)) return "Access & Cost";
  return "Diabetes";
}
