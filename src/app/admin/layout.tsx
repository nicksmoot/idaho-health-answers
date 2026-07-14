import Link from "next/link";
import { isAdmin } from "@/lib/auth";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const authed = await isAdmin();
  return (
    <div style={{ minHeight: "100vh", background: "#EFEDE5", display: "flex", flexDirection: "column" }}>
      <div style={{ background: "#15342B", color: "#BFE3D6" }}>
        <div
          style={{
            maxWidth: 1180,
            margin: "0 auto",
            padding: "12px 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 12,
            flexWrap: "wrap",
          }}
        >
          <Link href="/admin" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none", color: "#fff" }}>
            <span
              style={{
                width: 30,
                height: 30,
                borderRadius: 9,
                background: "linear-gradient(140deg,#16785F,#0E5444)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <span className="disp" style={{ color: "#fff", fontSize: 16, fontWeight: 800 }}>
                ?
              </span>
            </span>
            <span className="disp" style={{ fontWeight: 700, fontSize: 15 }}>
              Staff Workspace
            </span>
          </Link>
          <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 13 }}>
            <Link href="/" style={{ color: "#BFE3D6", textDecoration: "none" }}>
              ← Public site
            </Link>
            {authed && (
              <form action="/api/admin/logout" method="post">
                <button
                  style={{ background: "rgba(255,255,255,.1)", border: "none", color: "#DCEFE8", fontSize: 12.5, padding: "5px 12px", borderRadius: 20 }}
                >
                  Sign out
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
      <div style={{ flex: 1 }}>{children}</div>
    </div>
  );
}
