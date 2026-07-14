// Static site content + design constants (not stored in the DB).

/** Topic pill colors: [background, foreground]. Mirrors the design's TOPIC_TAG. */
export const TOPIC_TAG: Record<string, [string, string]> = {
  Diabetes: ["#E7F1EA", "#16785F"],
  "Heart Health": ["#FCEAE3", "#B33A1E"],
  "Mental Health": ["#F3ECF9", "#7A4FA3"],
  Nutrition: ["#FBEFD8", "#9A6A18"],
  "Family Health": ["#E6F0F8", "#2E6DA4"],
  "Access & Cost": ["#EDEAE0", "#5A5443"],
};

export function topicTag(topic: string): [string, string] {
  return TOPIC_TAG[topic] ?? ["#E7F1EA", "#16785F"];
}

/** Topic filter list on the Browse page. */
export const TOPICS = [
  "Diabetes",
  "Heart Health",
  "Mental Health",
  "Nutrition",
  "Family Health",
  "Access & Cost",
  "Aging",
  "Women’s Health",
  "Recovery",
  "Preventive Care",
];

/** Categories offered on the Ask form. */
export const ASK_TOPICS = [
  "General Health",
  "Diabetes",
  "Heart Health",
  "Blood Pressure",
  "Mental Health",
  "Addiction and Recovery",
  "Nutrition",
  "Weight Loss",
  "Children and Family Health",
  "Pregnancy and Women’s Health",
  "Aging and Caregiving",
  "Medication Questions",
  "Dental Health",
  "Vision",
  "Transportation to Care",
  "Insurance and Access",
  "Other",
];

/** Health tools & programs surfaced on the Resources page (project-owned). */
export const RESOURCE_TOOLS = [
  { icon: "🔍", title: "Find a Provider", body: "Search doctors and clinics taking new patients near you." },
  { icon: "🧭", title: "Medicaid Navigation", body: "Free help understanding and signing up for coverage." },
  { icon: "🤝", title: "Care Coordination", body: "Get help managing appointments and follow-ups." },
  { icon: "📞", title: "24/7 Nurse Line", body: "Talk to a nurse any time about “should I go in?” moments." },
  { icon: "🚐", title: "Transportation to Care", body: "Find rides to covered appointments if you’re eligible." },
  { icon: "📚", title: "Condition Education", body: "Plain-language guides for diabetes, heart health, and more." },
  { icon: "🍎", title: "Nutrition & Food Help", body: "Connect to nutrition support and food-assistance programs." },
  { icon: "🔔", title: "Preventive Reminders", body: "Stay on top of screenings, checkups, and vaccines." },
];

/** Home how-it-works steps. */
export const STEPS = [
  { n: "1", icon: "✍️", bg: "#E7F1EA", title: "Ask anything", body: "Type your question — anonymously, free, no account needed." },
  { n: "2", icon: "🩺", bg: "#FBEFD8", title: "An expert answers", body: "A local Idaho clinician writes a clear, plain-language reply." },
  { n: "3", icon: "📰", bg: "#FCEAE3", title: "Everyone learns", body: "It’s published online and in your community newspaper." },
];

/** Homepage stat ribbon. */
export const HERO_STATS = [
  { n: "2,400+", label: "Questions answered" },
  { n: "40+", label: "Idaho clinicians" },
  { n: "3", label: "Anchor newspapers" },
  { n: "100%", label: "Free & anonymous" },
];

/** Newspaper logos shown in the home showcase (marketing display). */
export const NEWSPAPER_LOGOS = [
  { name: "Idaho Statesman", market: "Boise", logo: "/logos/idaho-statesman.svg" },
  { name: "Lewiston Tribune", market: "Lewiston", logo: "/logos/lewiston-tribune.webp" },
  { name: "Coeur d’Alene Press", market: "Coeur d’Alene / Post Falls", logo: "/logos/cda-press.png" },
];

/** Urgency options on the Ask form. */
export const URGENCY_OPTIONS = ["No", "I’m not sure", "Yes"];

/** Publishing cadences (newspaper form). */
export const NP_CADENCES = ["Weekly", "Twice weekly", "Daily", "Other"];

/** Clinic contact roles (clinic form). */
export const CP_ROLES = [
  "Physician (MD/DO)",
  "Nurse Practitioner / PA",
  "Registered Dietitian",
  "Behavioral Health",
  "Clinic Administrator",
  "Other",
];
