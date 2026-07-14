import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { questionSchema, firstError } from "@/lib/validation";
import { sendMail } from "@/lib/mailer";

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const parsed = questionSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: firstError(parsed.error) }, { status: 422 });
  }
  const d = parsed.data;
  const anon = d.anonymous;

  const question = await prisma.question.create({
    data: {
      text: d.text,
      category: d.category || null,
      zip: d.zip || null,
      city: anon ? null : d.city || null,
      market: anon ? null : d.city || null,
      urgency: d.urgency,
      anonymous: anon,
      contactName: anon ? null : d.contactName || null,
      contactEmail: anon ? null : d.contactEmail || null,
      contactPhone: anon ? null : d.contactPhone || null,
      understood: d.understood,
      consent: d.consent,
      // Emergency-flagged questions jump straight to triage.
      status: d.urgency === "Yes" ? "Needs Emergency Disclaimer" : "New",
    },
  });

  const notify = process.env.INTAKE_NOTIFY_EMAIL;
  if (notify) {
    await sendMail({
      to: notify,
      subject: `New health question · ${d.category || "General"}${d.urgency === "Yes" ? " · URGENT" : ""}`,
      text: `A new question was submitted.\n\n"${d.text}"\n\nCategory: ${d.category || "—"}\nZIP: ${
        d.zip || "—"
      }\nUrgency: ${d.urgency}\nAnonymous: ${anon ? "yes" : "no"}\n\nReview it in the staff workspace.`,
    });
  }

  return NextResponse.json({ ok: true, id: question.id });
}
