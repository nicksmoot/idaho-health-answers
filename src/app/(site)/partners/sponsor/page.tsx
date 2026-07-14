import type { Metadata } from "next";
import PartnerForm, { type PartnerFormConfig } from "@/components/PartnerForm";

export const metadata: Metadata = {
  title: "Become a sponsor",
  description: "Power Idaho's community health conversation. Tell us about your organization.",
};

const config: PartnerFormConfig = {
  kind: "sponsor",
  tag: "♥ For sponsors",
  tagBg: "#EAF1F5",
  tagFg: "#2F6E8F",
  title: "Become a founding sponsor",
  subtitle:
    "Help make sure every answer comes with a real next step for Idahoans. Tell us about your organization and we’ll be in touch.",
  accent: "#2F6E8F",
  submitLabel: "Send sponsorship inquiry",
  confirmMsg:
    "A partnerships lead will reach out to talk through how a sponsorship supports the resource hub, care navigation, and the statewide column — and how your organization would be recognized.",
  rows: [
    [
      { key: "org", label: "Organization *", placeholder: "e.g. Acme Health" },
      { key: "role", label: "Your role", placeholder: "e.g. Community Partnerships" },
    ],
    [
      { key: "name", label: "Your name *", placeholder: "Your name" },
      { key: "email", label: "Email *", placeholder: "you@org.com" },
    ],
    [{ key: "focus", label: "What matters to your organization?", placeholder: "e.g. rural access, behavioral health, preventive care" }],
    [{ key: "msg", label: "Anything else?", type: "textarea", placeholder: "How you’d like to support Idaho Health Answers." }],
  ],
};

export default function SponsorPartnerPage() {
  return <PartnerForm config={config} />;
}
