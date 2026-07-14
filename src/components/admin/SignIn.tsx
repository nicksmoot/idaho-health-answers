export default function SignIn({ error }: { error?: boolean }) {
  return (
    <div style={{ maxWidth: 420, margin: "0 auto", padding: "80px 24px" }}>
      <div style={{ background: "#fff", border: "1px solid #E6E1D4", borderRadius: 18, padding: 32 }}>
        <div className="disp" style={{ fontSize: 22, fontWeight: 700, color: "#15342B", marginBottom: 6 }}>
          Staff sign in
        </div>
        <p style={{ fontSize: 14, color: "#6A6353", margin: "0 0 20px", lineHeight: 1.55 }}>
          The internal workspace for Innovation Collective staff. Enter your team access token to continue.
        </p>
        {error && (
          <div style={{ background: "#FCEAE3", border: "1px solid #F2C5B3", borderRadius: 10, padding: "10px 14px", fontSize: 13.5, color: "#B33A1E", fontWeight: 600, marginBottom: 16 }}>
            That token wasn’t right. Try again.
          </div>
        )}
        <form action="/api/admin/login" method="post">
          <input type="hidden" name="next" value="/admin" />
          <input
            name="token"
            type="password"
            autoFocus
            placeholder="Access token"
            style={{ width: "100%", border: "1px solid #E3D9C5", borderRadius: 11, padding: 13, fontSize: 15, background: "#FBF6EC", outline: "none", marginBottom: 14 }}
          />
          <button style={{ width: "100%", background: "#16785F", color: "#fff", border: "none", padding: 14, borderRadius: 11, fontWeight: 700, fontSize: 15 }}>
            Sign in
          </button>
        </form>
        <p style={{ fontSize: 12, color: "#A79F8C", margin: "16px 0 0", lineHeight: 1.5 }}>
          Pilot access uses a shared token (set <code>ADMIN_TOKEN</code>). Replace with SSO / role-based auth before
          collecting real health data at scale.
        </p>
      </div>
    </div>
  );
}
