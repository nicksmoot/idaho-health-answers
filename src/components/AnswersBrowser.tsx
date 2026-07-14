"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import AnswerCard from "@/components/AnswerCard";
import { TOPICS } from "@/lib/content";
import type { ArticleView } from "@/lib/queries";

export default function AnswersBrowser({ articles }: { articles: ArticleView[] }) {
  const params = useSearchParams();
  const initialTopic = params.get("topic") || "All";
  const [topic, setTopic] = useState(TOPICS.includes(initialTopic) ? initialTopic : "All");
  const [search, setSearch] = useState(params.get("q") || "");

  const filtered = useMemo(() => {
    const s = search.trim().toLowerCase();
    return articles.filter((a) => {
      const okT = topic === "All" || a.topic === topic;
      const okS =
        !s ||
        a.title.toLowerCase().includes(s) ||
        a.topic.toLowerCase().includes(s) ||
        a.question.toLowerCase().includes(s);
      return okT && okS;
    });
  }, [articles, topic, search]);

  const chips = ["All", ...TOPICS];

  return (
    <div className="container-x" style={{ paddingTop: 34, paddingBottom: 60 }}>
      <div style={{ marginBottom: 24 }}>
        <div
          style={{
            fontSize: 12.5,
            letterSpacing: ".14em",
            textTransform: "uppercase",
            color: "#16785F",
            fontWeight: 700,
            marginBottom: 8,
          }}
        >
          The answer library
        </div>
        <h1
          className="disp h-section"
          style={{ color: "#15342B", margin: "0 0 6px", fontWeight: 700, letterSpacing: "-.02em" }}
        >
          Browse trusted answers
        </h1>
        <p style={{ fontSize: 16, color: "#6A6353", margin: 0 }}>
          Real questions from Idaho residents, answered by local clinicians.
        </p>
      </div>

      <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 18, flexWrap: "wrap" }}>
        <div
          style={{
            flex: 1,
            minWidth: 240,
            display: "flex",
            alignItems: "center",
            gap: 10,
            background: "#fff",
            border: "1px solid #E3D9C5",
            borderRadius: 13,
            padding: "0 16px",
          }}
        >
          <span style={{ color: "#A79F8C", fontSize: 16 }}>⌕</span>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search health answers…"
            style={{ flex: 1, border: "none", outline: "none", background: "none", padding: "13px 0", fontSize: 15, color: "#1E2620" }}
          />
        </div>
        <Link
          href="/ask"
          style={{
            background: "#EC6B3E",
            color: "#fff",
            border: "none",
            padding: "13px 20px",
            borderRadius: 13,
            fontWeight: 700,
            fontSize: 14.5,
            whiteSpace: "nowrap",
            textDecoration: "none",
          }}
        >
          + Ask a question
        </Link>
      </div>

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 26 }}>
        {chips.map((t) => {
          const active = topic === t;
          return (
            <button
              key={t}
              onClick={() => setTopic(t)}
              style={{
                background: active ? "#16785F" : "#fff",
                border: `1px solid ${active ? "#16785F" : "#E3D9C5"}`,
                color: active ? "#fff" : "#3D4A40",
                padding: "8px 15px",
                borderRadius: 20,
                fontSize: 13,
                fontWeight: 600,
              }}
            >
              {t}
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div
          style={{
            background: "#fff",
            border: "1px solid #EADFCB",
            borderRadius: 18,
            padding: 40,
            textAlign: "center",
            color: "#6A6353",
          }}
        >
          No answers match that yet.{" "}
          <Link href="/ask" style={{ color: "#16785F", fontWeight: 700 }}>
            Ask this question
          </Link>{" "}
          and it might be next week’s answer.
        </div>
      ) : (
        <div className="grid-3">
          {filtered.map((a) => (
            <AnswerCard key={a.id} a={a} helpfulSuffix=" helpful" />
          ))}
        </div>
      )}
    </div>
  );
}
