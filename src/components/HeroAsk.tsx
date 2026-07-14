"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

const PILLS = ["Diabetes", "Mental Health", "Heart Health", "Nutrition"];

export default function HeroAsk() {
  const router = useRouter();
  const [q, setQ] = useState("");

  const ask = () => {
    const params = q.trim() ? `?q=${encodeURIComponent(q.trim())}` : "";
    router.push(`/ask${params}`);
  };

  return (
    <>
      <div
        style={{
          display: "flex",
          gap: 10,
          background: "#fff",
          border: "1px solid #E3D9C5",
          borderRadius: 16,
          padding: 8,
          boxShadow: "0 10px 30px rgba(20,52,43,.08)",
          flexWrap: "wrap",
        }}
      >
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && ask()}
          placeholder="What would you like to ask? e.g. Why am I always tired?"
          style={{
            flex: 1,
            minWidth: 180,
            border: "none",
            outline: "none",
            background: "none",
            padding: "13px 14px",
            fontSize: 16,
            color: "#1E2620",
          }}
        />
        <button
          onClick={ask}
          style={{
            background: "#16785F",
            color: "#fff",
            border: "none",
            padding: "13px 24px",
            borderRadius: 11,
            fontWeight: 700,
            fontSize: 15.5,
            whiteSpace: "nowrap",
          }}
        >
          Ask →
        </button>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap", marginTop: 16 }}>
        <span style={{ fontSize: 13, color: "#8A8270", fontWeight: 600 }}>Popular:</span>
        {PILLS.map((name) => (
          <button
            key={name}
            onClick={() => router.push(`/answers?topic=${encodeURIComponent(name)}`)}
            style={{
              background: "#fff",
              border: "1px solid #E3D9C5",
              color: "#3D4A40",
              padding: "6px 13px",
              borderRadius: 20,
              fontSize: 13,
              fontWeight: 600,
            }}
          >
            {name}
          </button>
        ))}
      </div>
    </>
  );
}
