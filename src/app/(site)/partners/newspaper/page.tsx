import type { Metadata } from "next";
import PartnerForm, { type PartnerFormConfig } from "@/components/PartnerForm";
import { NP_CADENCES } from "@/lib/content";

export const metadata: Metadata = {
  title: "Request a newspaper partnership",
  description: "Run a finished weekly health column with almost no lift. Tell us about your paper.",
};

const config: PartnerFormConfig = {
  kind: "newspaper",
  tag: "📰 For newspapers",
  tagBg: "#FBEFD8",
  tagFg: "#9A6A18",
  title: "Request a newspaper partnership",
  subtitle: "Run a finished weekly health column with almost no lift. Tell us about your paper.",
  accent: "#9A6A18",
  submitLabel: "Send partnership request",
  confirmMsg:
    "A partnerships coordinator will reach out with the weekly column format, print and web specs, and next steps to start running it in your paper.",
  rows: [
    [
      { key: "paper", label: "Newspaper name *", placeholder: "e.g. Idaho Statesman" },
      { key: "market", label: "Market / city", placeholder: "e.g. Boise" },
    ],
    [
      { key: "editor", label: "Your name *", placeholder: "Your name" },
      { key: "role", label: "Your role", placeholder: "e.g. Editor" },
    ],
    [
      { key: "email", label: "Email *", placeholder: "you@paper.com" },
      { key: "phone", label: "Phone", placeholder: "(208) 000-0000" },
    ],
    [
      { key: "circ", label: "Approx. circulation", placeholder: "e.g. 25,000" },
      { key: "cadence", label: "Publishing cadence", type: "select", options: NP_CADENCES },
    ],
    [{ key: "msg", label: "Anything else?", type: "textarea", placeholder: "Anything you’d like us to know?" }],
  ],
};

export default function NewspaperPartnerPage() {
  return <PartnerForm config={config} />;
}
