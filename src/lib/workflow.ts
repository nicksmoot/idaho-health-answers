// Question workflow: the ordered pipeline every submission moves through,
// plus the status → color mapping used by the admin inbox.

export const STATUSES = [
  "New",
  "Needs Triage",
  "Not Appropriate",
  "Needs Emergency Disclaimer",
  "Candidate for Article",
  "Sent for Review",
  "Priority Approved",
  "Assigned to Expert",
  "Awaiting Expert Response",
  "Response Received",
  "Editing",
  "In Review",
  "Revision Requested",
  "Approved",
  "Scheduled",
  "Published",
  "Archived",
] as const;

export type Status = (typeof STATUSES)[number];

/** Compact pipeline chips shown in the admin detail panel. */
export const ADMIN_QUEUE = [
  "New",
  "Needs Triage",
  "Candidate",
  "Sent for Review",
  "Assigned",
  "Response In",
  "In Review",
  "Approved",
  "Scheduled",
  "Published",
];

/** [foreground, background] per status. */
const STATUS_COLOR: Record<string, [string, string]> = {
  New: ["#16785F", "#E7F1EA"],
  "Needs Emergency Disclaimer": ["#B33A1E", "#FCEAE3"],
  "Candidate for Article": ["#16785F", "#E7F1EA"],
  "Sent for Review": ["#2F6E8F", "#EAF1F5"],
  "Assigned to Expert": ["#2E6DA4", "#E6F0F8"],
  "Response Received": ["#16785F", "#E7F1EA"],
  "In Review": ["#2F6E8F", "#EAF1F5"],
  Approved: ["#0E5444", "#E7F1EA"],
  Scheduled: ["#9A6A18", "#FBEFD8"],
  Published: ["#0E5444", "#E7F1EA"],
  Archived: ["#5A5443", "#EDEAE0"],
};

export function statusColor(status: string): [string, string] {
  return STATUS_COLOR[status] ?? ["#5A5443", "#EDEAE0"];
}

/** Actions offered in the admin detail panel, in order. */
export const ADMIN_ACTIONS: { label: string; to: Status; tone: "purple" | "muted" | "danger" | "green" }[] = [
  { label: "Send for review", to: "Sent for Review", tone: "purple" },
  { label: "Assign expert", to: "Assigned to Expert", tone: "muted" },
  { label: "Mark response received", to: "Response Received", tone: "muted" },
  { label: "Flag urgent", to: "Needs Emergency Disclaimer", tone: "danger" },
  { label: "Archive", to: "Archived", tone: "muted" },
];
