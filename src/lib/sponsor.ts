// Pluggable presenting-sponsor slot.
//
// The platform ships sponsor-agnostic: with no sponsor configured it reads as a
// neutral community project and shows a "become a sponsor" affordance. A future
// sponsor is dropped in entirely through env vars — no code changes:
//
//   NEXT_PUBLIC_SPONSOR_NAME="Acme Health"
//   NEXT_PUBLIC_SPONSOR_TAGLINE="A mission-driven Idaho health plan."
//   NEXT_PUBLIC_SPONSOR_PHONE="(800) 555-0100"
//   NEXT_PUBLIC_SPONSOR_URL="https://example.org"
//   NEXT_PUBLIC_SPONSOR_COLOR="#7A4FA3"   # optional accent
//
// (NEXT_PUBLIC_ so the header/footer client components can read it too.)

const name = (process.env.NEXT_PUBLIC_SPONSOR_NAME || "").trim();

export const sponsor = {
  enabled: name.length > 0,
  name,
  tagline: (process.env.NEXT_PUBLIC_SPONSOR_TAGLINE || "").trim(),
  phone: (process.env.NEXT_PUBLIC_SPONSOR_PHONE || "").trim(),
  url: (process.env.NEXT_PUBLIC_SPONSOR_URL || "").trim(),
};

// Accent palette for the Resources / sponsor sections. Neutral by default; a
// sponsor can override the main accent with NEXT_PUBLIC_SPONSOR_COLOR.
export const sponsorTheme = {
  accent: (process.env.NEXT_PUBLIC_SPONSOR_COLOR || "#2F6E8F").trim(),
  soft: "#EAF1F5",
  line: "#D2E1EA",
  dark: "#234E66",
  text: "#243A45",
  muted: "#54677A",
  gradFrom: "#2F6E8F",
  gradTo: "#234E66",
};

/** Byline suffix that credits the sponsor on each answer (empty when none). */
export function sponsorSuffix(org: string): string {
  if (!sponsor.enabled) return "";
  if (sponsor.name && org.includes(sponsor.name)) return "";
  return ` & ${sponsor.name}`;
}
