export default function EmergencyBlock() {
  return (
    <div
      style={{
        background: "#FCEAE3",
        border: "1px solid #F2C5B3",
        borderRadius: 18,
        padding: "20px 24px",
        display: "flex",
        gap: 16,
        alignItems: "flex-start",
      }}
    >
      <span style={{ fontSize: 24, lineHeight: 1.1 }}>🚨</span>
      <div>
        <div className="disp" style={{ fontWeight: 700, color: "#B33A1E", fontSize: 16, marginBottom: 5 }}>
          This isn’t for emergencies.
        </div>
        <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.6, color: "#774436" }}>
          For chest pain, trouble breathing, signs of stroke, severe bleeding, or thoughts of self-harm, call{" "}
          <strong>911</strong> right away. For a mental health crisis, call or text <strong>988</strong>.
        </p>
      </div>
    </div>
  );
}
