import Link from "next/link";
import type { Metadata } from "next";
import { prisma } from "@/lib/db";
import { isAdmin } from "@/lib/auth";
import { statusColor, ADMIN_QUEUE, ADMIN_ACTIONS } from "@/lib/workflow";
import { formatDateShort } from "@/lib/format";
import { setStatusAction } from "./actions";
import SignIn from "@/components/admin/SignIn";

export const metadata: Metadata = { title: "Staff workspace", robots: { index: false } };
export const dynamic = "force-dynamic";

const STAT_BUCKETS: { label: string; color: string; statuses?: string[]; kind?: "articles" | "requests" }[] = [
  { label: "New questions", color: "#16785F", statuses: ["New"] },
  { label: "Awaiting triage", color: "#B33A1E", statuses: ["Needs Triage", "Needs Emergency Disclaimer"] },
  { label: "In review", color: "#2F6E8F", statuses: ["Sent for Review", "In Review"] },
  { label: "Assigned to experts", color: "#2E6DA4", statuses: ["Assigned to Expert", "Awaiting Expert Response"] },
  { label: "Response received", color: "#9A6A18", statuses: ["Response Received", "Editing", "Approved", "Scheduled"] },
  { label: "Published", color: "#0E5444", kind: "articles" },
];

export default async function AdminPage({ searchParams }: { searchParams: Promise<{ sel?: string; error?: string }> }) {
  const sp = await searchParams;

  if (!(await isAdmin())) {
    return <SignIn error={sp.error === "1"} />;
  }

  const [questions, grouped, publishedCount, partnerRequests] = await Promise.all([
    prisma.question.findMany({ orderBy: { createdAt: "desc" }, take: 60 }),
    prisma.question.groupBy({ by: ["status"], _count: { _all: true } }),
    prisma.article.count({ where: { status: "published" } }),
    prisma.partnerRequest.count({ where: { status: "new" } }),
  ]);

  const countByStatus = Object.fromEntries(grouped.map((g) => [g.status, g._count._all]));
  const stats = STAT_BUCKETS.map((b) => ({
    ...b,
    n:
      b.kind === "articles"
        ? publishedCount
        : (b.statuses || []).reduce((sum, s) => sum + (countByStatus[s] || 0), 0),
  }));

  const selected = (sp.sel && questions.find((q) => q.id === sp.sel)) || questions[0] || null;

  return (
    <div style={{ maxWidth: 1180, margin: "0 auto", padding: "28px 24px 56px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6, flexWrap: "wrap", gap: 10 }}>
        <div>
          <div style={{ fontSize: 11, letterSpacing: ".14em", textTransform: "uppercase", color: "#8A8270", fontWeight: 700, marginBottom: 4 }}>
            Innovation Collective · Staff workspace
          </div>
          <h1 className="disp" style={{ fontSize: 28, color: "#15342B", margin: 0, fontWeight: 700, letterSpacing: "-.02em" }}>
            Question inbox &amp; workflow
          </h1>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
          <Link
            href="/admin/newspapers"
            style={{ background: "#2F6E8F", color: "#fff", padding: "9px 15px", borderRadius: 10, fontWeight: 700, fontSize: 13, textDecoration: "none" }}
          >
            Newspaper syndication →
          </Link>
          <span style={{ display: "flex", alignItems: "center", gap: 9, fontSize: 13, color: "#6A6353" }}>
            <span style={{ width: 9, height: 9, borderRadius: "50%", background: "#16785F" }} />
            {partnerRequests} new partner request{partnerRequests === 1 ? "" : "s"}
          </span>
        </div>
      </div>
      <p style={{ fontSize: 13.5, color: "#8A8270", margin: "0 0 22px", maxWidth: "50em" }}>
        The operating system behind the column: every submission becomes a tracked record that moves from intake through
        expert response, sponsor/editorial review, and publication.
      </p>

      {/* stats */}
      <div className="stat-grid" style={{ gridTemplateColumns: "repeat(6,1fr)", gap: 12, marginBottom: 24 }}>
        {stats.map((s) => (
          <div key={s.label} style={{ background: "#fff", border: "1px solid #E6E1D4", borderRadius: 14, padding: "14px 16px", borderTop: `3px solid ${s.color}` }}>
            <div className="disp" style={{ fontSize: 30, fontWeight: 700, color: "#15342B", lineHeight: 1 }}>
              {s.n}
            </div>
            <div style={{ fontSize: 11.5, color: "#6A6353", marginTop: 6, lineHeight: 1.3 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* main */}
      <div className="admin-main" style={{ gap: 18, alignItems: "start" }}>
        {/* inbox */}
        <div style={{ background: "#fff", border: "1px solid #E6E1D4", borderRadius: 16, overflow: "hidden" }}>
          <div style={{ padding: "14px 18px", borderBottom: "1px solid #F0ECE0", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontWeight: 700, fontSize: 14, color: "#15342B" }}>Incoming questions</span>
            <span style={{ fontSize: 12, color: "#A79F8C" }}>{questions.length} total</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", maxHeight: 640, overflowY: "auto" }}>
            {questions.map((r) => {
              const [fg, bg] = statusColor(r.status);
              const active = selected?.id === r.id;
              return (
                <Link
                  key={r.id}
                  href={`/admin?sel=${r.id}`}
                  scroll={false}
                  style={{
                    textAlign: "left",
                    background: active ? "#F4FAF7" : "#fff",
                    borderBottom: "1px solid #F4F1E8",
                    borderLeft: `3px solid ${active ? "#16785F" : "transparent"}`,
                    padding: "13px 16px",
                    display: "flex",
                    flexDirection: "column",
                    gap: 7,
                    textDecoration: "none",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
                    <span style={{ fontSize: 11.5, fontWeight: 700, color: "#8A8270" }}>
                      {r.id.slice(-6).toUpperCase()} · {formatDateShort(r.createdAt)}
                    </span>
                    <span style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: ".04em", textTransform: "uppercase", padding: "3px 8px", borderRadius: 20, background: bg, color: fg }}>
                      {r.status}
                    </span>
                  </div>
                  <div style={{ fontSize: 14, lineHeight: 1.35, color: "#1E2620", fontWeight: 500 }}>{r.text}</div>
                  <div style={{ display: "flex", gap: 8, alignItems: "center", fontSize: 11.5, color: "#8A8270", flexWrap: "wrap" }}>
                    <span style={{ background: "#F1EEE4", padding: "2px 7px", borderRadius: 4 }}>{r.category || "General"}</span>
                    <span>{r.city || "—"}{r.zip ? ` · ${r.zip}` : ""}</span>
                    {r.anonymous && <span style={{ color: "#A79F8C" }}>· anonymous</span>}
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* detail */}
        <div style={{ background: "#fff", border: "1px solid #E6E1D4", borderRadius: 16, position: "sticky", top: 20 }}>
          {selected ? (
            <>
              <div style={{ padding: "16px 20px", borderBottom: "1px solid #F0ECE0", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontWeight: 700, fontSize: 13, color: "#8A8270" }}>{selected.id.slice(-6).toUpperCase()}</span>
                <span style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: ".04em", textTransform: "uppercase", padding: "3px 9px", borderRadius: 20, background: statusColor(selected.status)[1], color: statusColor(selected.status)[0] }}>
                  {selected.status}
                </span>
              </div>
              <div style={{ padding: 20 }}>
                <div className="disp" style={{ fontSize: 19, lineHeight: 1.35, color: "#15342B", fontWeight: 600, marginBottom: 16 }}>
                  “{selected.text}”
                </div>
                {selected.urgency === "Yes" && (
                  <div style={{ background: "#FCEAE3", border: "1px solid #F2C5B3", borderRadius: 10, padding: "10px 12px", marginBottom: 16, fontSize: 12.5, color: "#B33A1E", fontWeight: 600 }}>
                    🚨 Urgency flag: requires emergency disclaimer before any response.
                  </div>
                )}
                <div style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: "9px 14px", fontSize: 13, color: "#6A6353", marginBottom: 20 }}>
                  <span style={{ color: "#A79F8C" }}>Category</span>
                  <span style={{ color: "#15342B", fontWeight: 500 }}>{selected.category || "—"}</span>
                  <span style={{ color: "#A79F8C" }}>Location</span>
                  <span>{selected.city || "—"}{selected.zip ? ` · ${selected.zip}` : ""}</span>
                  <span style={{ color: "#A79F8C" }}>Urgency</span>
                  <span>{selected.urgency}</span>
                  <span style={{ color: "#A79F8C" }}>Contact</span>
                  <span>{selected.anonymous ? "Anonymous" : selected.contactEmail || selected.contactName || "—"}</span>
                  <span style={{ color: "#A79F8C" }}>Assigned</span>
                  <span>{selected.assignedExpert || "—"}</span>
                </div>

                <div style={{ fontSize: 11, letterSpacing: ".1em", textTransform: "uppercase", color: "#A79F8C", fontWeight: 700, marginBottom: 10 }}>
                  Move to
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 7, marginBottom: 16 }}>
                  {ADMIN_ACTIONS.map((a) => {
                    const tone =
                      a.tone === "purple"
                        ? { bg: "#2F6E8F", fg: "#fff" }
                        : a.tone === "danger"
                        ? { bg: "#F1EEE4", fg: "#B33A1E" }
                        : { bg: "#F1EEE4", fg: "#3D4A40" };
                    return (
                      <form key={a.to} action={setStatusAction}>
                        <input type="hidden" name="id" value={selected.id} />
                        <input type="hidden" name="status" value={a.to} />
                        <button style={{ background: tone.bg, color: tone.fg, fontSize: 12, fontWeight: 600, padding: "7px 13px", borderRadius: 9, border: "none" }}>
                          {a.label}
                        </button>
                      </form>
                    );
                  })}
                </div>

                <Link
                  href={`/admin/publish/${selected.id}`}
                  style={{ display: "block", textAlign: "center", background: "#16785F", color: "#fff", padding: "12px", borderRadius: 10, fontWeight: 700, fontSize: 14, textDecoration: "none", marginBottom: 18 }}
                >
                  ✎ Draft &amp; publish answer →
                </Link>

                <div style={{ borderTop: "1px solid #F0ECE0", paddingTop: 14, fontSize: 11, letterSpacing: ".1em", textTransform: "uppercase", color: "#A79F8C", fontWeight: 700, marginBottom: 10 }}>
                  Workflow
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                  {ADMIN_QUEUE.map((q) => (
                    <span key={q} style={{ fontSize: 10.5, color: "#8A8270", background: "#F4F1E8", padding: "4px 8px", borderRadius: 6 }}>
                      {q}
                    </span>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <div style={{ padding: 40, textAlign: "center", color: "#8A8270" }}>No questions yet.</div>
          )}
        </div>
      </div>
    </div>
  );
}
