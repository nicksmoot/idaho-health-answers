import type { Metadata } from "next";
import PartnerForm, { type PartnerFormConfig } from "@/components/PartnerForm";
import { CP_ROLES } from "@/lib/content";

export const metadata: Metadata = {
  title: "Request to join the network",
  description: "Answer the questions you choose and build trust in your community. Tell us about you.",
};

const config: PartnerFormConfig = {
  kind: "clinic",
  tag: "🩺 For clinics & doctors",
  tagBg: "#E6F0F8",
  tagFg: "#2E6DA4",
  title: "Request to join the network",
  subtitle: "Answer the questions you choose and build trust in your community. Tell us about you.",
  accent: "#2E6DA4",
  submitLabel: "Send my request",
  confirmMsg:
    "A program coordinator will reach out to talk through which topics fit your practice and how the light-touch workflow runs. Welcome to the network.",
  rows: [
    [
      { key: "org", label: "Clinic / organization *", placeholder: "e.g. Heritage Health" },
      { key: "city", label: "City / market", placeholder: "e.g. Coeur d’Alene" },
    ],
    [
      { key: "name", label: "Your name *", placeholder: "Your name" },
      { key: "cred", label: "Credentials", placeholder: "e.g. MD, RD, PsyD" },
    ],
    [
      { key: "email", label: "Email *", placeholder: "you@clinic.org" },
      { key: "role", label: "Your role", type: "select", options: CP_ROLES },
    ],
    [{ key: "spec", label: "Topics you could speak to", placeholder: "e.g. diabetes, pediatrics, mental health" }],
    [{ key: "msg", label: "What draws you to this?", type: "textarea", placeholder: "What draws you to this project?" }],
  ],
};

export default function ClinicPartnerPage() {
  return <PartnerForm config={config} />;
}
