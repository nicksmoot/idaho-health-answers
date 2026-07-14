"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { sponsor } from "@/lib/sponsor";

const NAV: { label: string; href: string; match: string[] }[] = [
  { label: "Browse Answers", href: "/answers", match: ["/answers"] },
  { label: "Clinic Network", href: "/network", match: ["/network"] },
  { label: "Resources", href: "/resources", match: ["/resources"] },
  { label: "Partner With Us", href: "/partners", match: ["/partners"] },
  { label: "About", href: "/about", match: ["/about"] },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const isActive = (m: string[]) => m.some((p) => pathname === p || pathname.startsWith(p + "/"));

  return (
    <>
      {/* top utility bar */}
      <div style={{ background: "#0E5444", color: "#BFE3D6", fontSize: 12.5 }}>
        <div
          style={{
            maxWidth: 1180,
            margin: "0 auto",
            padding: "8px 24px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 12,
          }}
        >
          <span className="tb-label" style={{ display: "flex", alignItems: "center", gap: 8, letterSpacing: ".01em" }}>
            <span style={{ fontSize: 14 }}>🌲</span>
            <span>A nonprofit community health project · made in Idaho</span>
          </span>
          <span style={{ display: "flex", gap: 16, alignItems: "center" }}>
            {sponsor.enabled ? (
              <span className="tb-label" style={{ display: "flex", alignItems: "center", gap: 7 }}>
                Presented with support from{" "}
                <span className="disp" style={{ fontWeight: 700, color: "#DCEFE8" }}>
                  {sponsor.name}
                </span>{" "}
                <span style={{ color: "#7FD0BC" }}>♥</span>
              </span>
            ) : (
              <Link href="/partners" className="tb-label" style={{ color: "#BFE3D6", textDecoration: "none" }}>
                Interested in sponsoring this project? →
              </Link>
            )}
            <Link
              href="/admin"
              style={{
                background: "rgba(255,255,255,.1)",
                border: "none",
                color: "#DCEFE8",
                fontSize: 12,
                padding: "4px 10px",
                borderRadius: 20,
                textDecoration: "none",
              }}
            >
              Staff sign in
            </Link>
          </span>
        </div>
      </div>

      {/* header / nav */}
      <header
        style={{
          background: "rgba(251,246,236,.92)",
          backdropFilter: "blur(8px)",
          WebkitBackdropFilter: "blur(8px)",
          borderBottom: "1px solid #EADFCB",
          position: "sticky",
          top: 0,
          zIndex: 50,
        }}
      >
        <div
          style={{
            maxWidth: 1180,
            margin: "0 auto",
            padding: "14px 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 20,
          }}
        >
          <Link href="/" style={{ display: "flex", alignItems: "center", gap: 12, textDecoration: "none" }}>
            <span
              style={{
                flex: "none",
                width: 42,
                height: 42,
                borderRadius: 13,
                background: "linear-gradient(140deg,#16785F,#0E5444)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 4px 12px rgba(14,84,68,.28)",
                position: "relative",
              }}
            >
              <span className="disp" style={{ color: "#fff", fontSize: 22, fontWeight: 800 }}>
                ?
              </span>
              <span
                style={{
                  position: "absolute",
                  right: -4,
                  bottom: -4,
                  width: 18,
                  height: 18,
                  borderRadius: "50%",
                  background: "#EC6B3E",
                  border: "2px solid #FBF6EC",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 9,
                  color: "#fff",
                }}
              >
                ♥
              </span>
            </span>
            <span>
              <span
                className="disp"
                style={{
                  display: "block",
                  fontWeight: 700,
                  fontSize: 20,
                  lineHeight: 1,
                  color: "#15342B",
                  letterSpacing: "-.02em",
                }}
              >
                Idaho Health Answers
              </span>
              <span
                style={{
                  display: "block",
                  fontSize: 10.5,
                  letterSpacing: ".14em",
                  textTransform: "uppercase",
                  color: "#16785F",
                  fontWeight: 600,
                  marginTop: 3,
                }}
              >
                Ask. Learn. Feel better.
              </span>
            </span>
          </Link>

          <nav className="site-nav" style={{ gap: 4, alignItems: "center" }}>
            {NAV.map((n) => {
              const active = isActive(n.match);
              return (
                <Link
                  key={n.href}
                  href={n.href}
                  style={{
                    background: active ? "#E7F1EA" : "transparent",
                    border: "none",
                    color: active ? "#0E5444" : "#3D4A40",
                    padding: "9px 14px",
                    fontSize: 14,
                    fontWeight: 600,
                    borderRadius: 9,
                    whiteSpace: "nowrap",
                    textDecoration: "none",
                  }}
                >
                  {n.label}
                </Link>
              );
            })}
          </nav>

          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Link
              href="/ask"
              style={{
                background: "#EC6B3E",
                color: "#fff",
                border: "none",
                padding: "11px 18px",
                borderRadius: 11,
                fontWeight: 700,
                fontSize: 14.5,
                boxShadow: "0 4px 12px rgba(236,107,62,.3)",
                whiteSpace: "nowrap",
                textDecoration: "none",
              }}
            >
              Ask a Question
            </Link>
            <button
              onClick={() => setMenuOpen((o) => !o)}
              className="site-burger"
              aria-label="Menu"
              style={{
                background: "#EDE4D2",
                border: "none",
                width: 42,
                height: 42,
                borderRadius: 11,
                fontSize: 18,
                color: "#15342B",
              }}
            >
              ☰
            </button>
          </div>
        </div>

        {menuOpen && (
          <div
            className="site-mobile-menu"
            style={{
              borderTop: "1px solid #EADFCB",
              padding: "10px 16px 16px",
              display: "flex",
              flexDirection: "column",
              gap: 4,
              background: "#FBF6EC",
            }}
          >
            {NAV.map((n) => {
              const active = isActive(n.match);
              return (
                <Link
                  key={n.href}
                  href={n.href}
                  onClick={() => setMenuOpen(false)}
                  style={{
                    background: active ? "#E7F1EA" : "transparent",
                    border: "none",
                    color: active ? "#0E5444" : "#3D4A40",
                    padding: "13px 14px",
                    fontSize: 15,
                    fontWeight: 600,
                    borderRadius: 10,
                    textAlign: "left",
                    textDecoration: "none",
                  }}
                >
                  {n.label}
                </Link>
              );
            })}
          </div>
        )}
      </header>
    </>
  );
}
