import Link from "next/link";
import { topicTag } from "@/lib/content";
import { sponsorSuffix } from "@/lib/sponsor";
import type { ArticleView } from "@/lib/queries";

export default function AnswerCard({ a, helpfulSuffix = "" }: { a: ArticleView; helpfulSuffix?: string }) {
  const [tagBg, tagFg] = topicTag(a.topic);
  return (
    <Link
      href={`/answers/${a.slug}`}
      style={{
        textAlign: "left",
        background: "#fff",
        border: "1px solid #EADFCB",
        borderRadius: 18,
        padding: 22,
        display: "flex",
        flexDirection: "column",
        gap: 13,
        boxShadow: "0 2px 10px rgba(20,52,43,.04)",
        textDecoration: "none",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span
          style={{
            background: tagBg,
            color: tagFg,
            fontSize: 11.5,
            fontWeight: 700,
            padding: "5px 11px",
            borderRadius: 20,
          }}
        >
          {a.topic}
        </span>
        {a.helpful > 0 && (
          <span style={{ fontSize: 12, color: "#A79F8C", display: "flex", alignItems: "center", gap: 5 }}>
            ▲ {a.helpful.toLocaleString()}
            {helpfulSuffix}
          </span>
        )}
      </div>
      <div
        className="disp"
        style={{ fontSize: 20, lineHeight: 1.18, color: "#15342B", fontWeight: 600, letterSpacing: "-.01em" }}
      >
        {a.title}
      </div>
      <p style={{ fontSize: 14, lineHeight: 1.55, color: "#6A6353", margin: 0 }}>{a.shortAnswer}</p>
      <div
        style={{
          marginTop: "auto",
          borderTop: "1px solid #F0E8D8",
          paddingTop: 13,
          display: "flex",
          alignItems: "center",
          gap: 10,
        }}
      >
        <span
          style={{
            width: 34,
            height: 34,
            borderRadius: "50%",
            background: a.color,
            color: "#fff",
            fontSize: 12,
            fontWeight: 700,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flex: "none",
          }}
        >
          {a.initials}
        </span>
        <div style={{ fontSize: 12, lineHeight: 1.3 }}>
          <div style={{ fontWeight: 700, color: "#15342B" }}>
            {a.expertName}
            {a.expertCredentials ? `, ${a.expertCredentials}` : ""}
          </div>
          <div style={{ color: "#8A8270" }}>
            {a.org}
            <span style={{ color: "#2F6E8F", fontWeight: 700 }}>{sponsorSuffix(a.org)}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
