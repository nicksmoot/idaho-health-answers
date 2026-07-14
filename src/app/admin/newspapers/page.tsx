import Link from "next/link";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { isAdmin } from "@/lib/auth";
import { siteUrl } from "@/lib/syndication";
import { formatDateShort } from "@/lib/format";
import { toggleNewspaperAction, resyndicateAction } from "../actions";

export const metadata: Metadata = { title: "Newspaper syndication", robots: { index: false } };
export const dynamic = "force-dynamic";

const deliveryColor: Record<string, string> = { sent: "#16785F", failed: "#B33A1E", skipped: "#9A6A18", pending: "#8A8270" };

export default async function NewspapersAdmin({ searchParams }: { searchParams: Promise<{ published?: string }> }) {
  if (!(await isAdmin())) redirect("/admin");
  const sp = await searchParams;

  const [partners, deliveries, latestArticle] = await Promise.all([
    prisma.newspaperPartner.findMany({ orderBy: { createdAt: "asc" }, include: { _count: { select: { deliveries: true } } } }),
    prisma.delivery.findMany({ orderBy: { createdAt: "desc" }, take: 24, include: { partner: true, article: true } }),
    prisma.article.findFirst({ where: { status: "published" }, orderBy: { publishedAt: "desc" } }),
  ]);

  const base = siteUrl();

  return (
    <div style={{ maxWidth: 1180, margin: "0 auto", padding: "28px 24px 60px" }}>
      <Link href="/admin" style={{ color: "#16785F", fontWeight: 700, fontSize: 13.5, textDecoration: "none" }}>
        ← Inbox
      </Link>
      <h1 className="disp" style={{ fontSize: 26, color: "#15342B", margin: "12px 0 4px", fontWeight: 700, letterSpacing: "-.02em" }}>
        Newspaper syndication
      </h1>
      <p style={{ fontSize: 14, color: "#8A8270", margin: "0 0 20px", maxWidth: "56em" }}>
        Every published answer is auto-sent to active partners by email and webhook, and is always available on each
        paper’s pull feed. This is the distribution network.
      </p>

      {sp.published && (
        <div style={{ background: "#E7F1EA", border: "1px solid #CDE3D8", borderRadius: 12, padding: "12px 16px", fontSize: 14, color: "#0E5444", marginBottom: 20 }}>
          ✓ Published &amp; syndicated <strong>{sp.published}</strong> to all active newspaper partners.{" "}
          <Link href={`/answers/${sp.published}`} style={{ color: "#16785F", fontWeight: 700 }}>
            View article →
          </Link>
        </div>
      )}

      {/* global feeds */}
      <div style={{ background: "#fff", border: "1px solid #E6E1D4", borderRadius: 14, padding: 18, marginBottom: 22 }}>
        <div style={{ fontWeight: 700, fontSize: 13, color: "#15342B", marginBottom: 10 }}>Master feeds (all partners)</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8, fontSize: 13 }}>
          <FeedRow label="RSS 2.0" url={`${base}/feed.xml`} />
          <FeedRow label="JSON Feed" url={`${base}/api/feed`} />
        </div>
      </div>

      {/* partners */}
      <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 28 }}>
        {partners.map((p) => (
          <div key={p.id} style={{ background: "#fff", border: "1px solid #E6E1D4", borderRadius: 14, padding: 18 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12, flexWrap: "wrap" }}>
              <div>
                <div className="disp" style={{ fontSize: 18, fontWeight: 700, color: "#15342B" }}>
                  {p.name}{" "}
                  <span style={{ fontSize: 12, fontWeight: 600, color: p.active ? "#16785F" : "#A79F8C" }}>
                    {p.active ? "● active" : "○ paused"}
                  </span>
                </div>
                <div style={{ fontSize: 12.5, color: "#8A8270", marginTop: 2 }}>
                  {p.market} · {p.cadence || "Weekly"} · {p._count.deliveries} deliveries · {p.deliveryEmail || "no email"}
                </div>
              </div>
              <form action={toggleNewspaperAction}>
                <input type="hidden" name="id" value={p.id} />
                <button style={{ background: p.active ? "#F1EEE4" : "#16785F", color: p.active ? "#3D4A40" : "#fff", border: "none", fontSize: 12.5, fontWeight: 700, padding: "8px 14px", borderRadius: 9 }}>
                  {p.active ? "Pause sending" : "Activate"}
                </button>
              </form>
            </div>
            <div style={{ marginTop: 12, display: "flex", flexDirection: "column", gap: 7, fontSize: 12.5 }}>
              <FeedRow label="Their RSS" url={`${base}/feed/${p.feedToken}`} />
              <FeedRow label="Their JSON" url={`${base}/api/newspapers/${p.feedToken}`} />
            </div>
          </div>
        ))}
      </div>

      {/* deliveries log */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12, flexWrap: "wrap", gap: 10 }}>
        <div className="disp" style={{ fontSize: 18, fontWeight: 700, color: "#15342B" }}>
          Recent deliveries
        </div>
        {latestArticle && (
          <form action={resyndicateAction}>
            <input type="hidden" name="articleId" value={latestArticle.id} />
            <button style={{ background: "#F1EEE4", color: "#3D4A40", border: "none", fontSize: 12.5, fontWeight: 700, padding: "8px 14px", borderRadius: 9 }}>
              ↻ Re-send latest ({latestArticle.slug.slice(0, 24)}…)
            </button>
          </form>
        )}
      </div>
      <div style={{ background: "#fff", border: "1px solid #E6E1D4", borderRadius: 14, overflow: "hidden" }}>
        {deliveries.length === 0 ? (
          <div style={{ padding: 28, textAlign: "center", color: "#8A8270", fontSize: 14 }}>
            No deliveries yet. Publish an answer from the inbox to syndicate it.
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column" }}>
            {deliveries.map((d) => (
              <div key={d.id} style={{ display: "flex", alignItems: "center", gap: 12, padding: "11px 16px", borderBottom: "1px solid #F4F1E8", fontSize: 12.5, flexWrap: "wrap" }}>
                <span style={{ width: 62, color: "#A79F8C" }}>{formatDateShort(d.createdAt)}</span>
                <span style={{ fontWeight: 700, color: deliveryColor[d.status] || "#8A8270", width: 64, textTransform: "uppercase", fontSize: 11 }}>
                  {d.status}
                </span>
                <span style={{ background: "#F1EEE4", padding: "2px 7px", borderRadius: 4, width: 64, textAlign: "center", color: "#6A6353" }}>{d.channel}</span>
                <span style={{ fontWeight: 600, color: "#15342B", minWidth: 130 }}>{d.partner.name}</span>
                <span style={{ color: "#8A8270", flex: 1, minWidth: 160 }}>{d.article.title}</span>
                <span style={{ color: "#A79F8C", fontSize: 11.5 }}>{d.detail}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function FeedRow({ label, url }: { label: string; url: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
      <span style={{ fontWeight: 700, color: "#6A6353", width: 78 }}>{label}</span>
      <a href={url} target="_blank" rel="noreferrer" style={{ color: "#2E6DA4", fontFamily: "monospace", fontSize: 12.5, wordBreak: "break-all" }}>
        {url}
      </a>
    </div>
  );
}
