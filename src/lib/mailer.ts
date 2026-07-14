import "server-only";
import nodemailer from "nodemailer";

export type MailInput = {
  to: string;
  subject: string;
  text: string;
  html?: string;
  attachments?: { filename: string; content: string | Buffer; contentType?: string }[];
};

export type MailResult = { sent: boolean; detail: string };

let cached: nodemailer.Transporter | null | undefined;

function transport(): nodemailer.Transporter | null {
  if (cached !== undefined) return cached;
  const host = process.env.SMTP_HOST;
  if (!host) {
    cached = null;
    return cached;
  }
  cached = nodemailer.createTransport({
    host,
    port: Number(process.env.SMTP_PORT || 587),
    secure: Number(process.env.SMTP_PORT || 587) === 465,
    auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined,
  });
  return cached;
}

export function mailConfigured(): boolean {
  return !!process.env.SMTP_HOST;
}

/**
 * Send an email if SMTP is configured. When it isn't, we don't fail — we return
 * `sent:false` with a "skipped" detail so callers can record the intent.
 */
export async function sendMail(input: MailInput): Promise<MailResult> {
  const t = transport();
  if (!t) return { sent: false, detail: "SMTP not configured (skipped)" };
  try {
    const info = await t.sendMail({
      from: process.env.SMTP_FROM || "Idaho Health Answers <no-reply@idahohealthanswers.org>",
      ...input,
    });
    return { sent: true, detail: `Sent: ${info.messageId}` };
  } catch (e) {
    return { sent: false, detail: `Send failed: ${(e as Error).message}` };
  }
}
