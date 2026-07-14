import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { newspaperRequestSchema, clinicRequestSchema, sponsorRequestSchema, firstError } from "@/lib/validation";
import { sendMail } from "@/lib/mailer";

export async function POST(req: Request) {
  let body: { kind?: string } & Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const kind = body.kind;
  if (kind !== "newspaper" && kind !== "clinic" && kind !== "sponsor") {
    return NextResponse.json({ ok: false, error: "Unknown partner type." }, { status: 400 });
  }

  if (kind === "sponsor") {
    const parsed = sponsorRequestSchema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ ok: false, error: firstError(parsed.error) }, { status: 422 });
    const d = parsed.data;
    await prisma.partnerRequest.create({
      data: {
        kind,
        orgName: d.org,
        contact: d.name,
        email: d.email,
        phone: null,
        market: null,
        role: d.role || null,
        details: JSON.stringify(d),
      },
    });
    await notifyIntake(`Sponsorship inquiry · ${d.org}`, d);
    return NextResponse.json({ ok: true });
  }

  if (kind === "newspaper") {
    const parsed = newspaperRequestSchema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ ok: false, error: firstError(parsed.error) }, { status: 422 });
    const d = parsed.data;
    await prisma.partnerRequest.create({
      data: {
        kind,
        orgName: d.paper,
        contact: d.editor,
        email: d.email,
        phone: d.phone || null,
        market: d.market || null,
        role: d.role || null,
        details: JSON.stringify(d),
      },
    });
    await notifyIntake(`Newspaper partnership request · ${d.paper}`, d);
    return NextResponse.json({ ok: true });
  }

  const parsed = clinicRequestSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ ok: false, error: firstError(parsed.error) }, { status: 422 });
  const d = parsed.data;
  await prisma.partnerRequest.create({
    data: {
      kind,
      orgName: d.org,
      contact: d.name,
      email: d.email,
      phone: null,
      market: d.city || null,
      role: d.role || null,
      details: JSON.stringify(d),
    },
  });
  await notifyIntake(`Clinic/provider request · ${d.org}`, d);
  return NextResponse.json({ ok: true });
}

async function notifyIntake(subject: string, payload: Record<string, unknown>) {
  const notify = process.env.INTAKE_NOTIFY_EMAIL;
  if (!notify) return;
  const lines = Object.entries(payload)
    .filter(([k]) => k !== "kind")
    .map(([k, v]) => `${k}: ${v || "—"}`)
    .join("\n");
  await sendMail({ to: notify, subject, text: `A new partnership request came in.\n\n${lines}` });
}
