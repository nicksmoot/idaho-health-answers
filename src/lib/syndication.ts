import "server-only";
import { prisma } from "./db";
import { sendMail, mailConfigured } from "./mailer";
import { formatDate } from "./format";
import { sponsor, sponsorSuffix } from "./sponsor";
import type { Article, NewspaperPartner } from "@prisma/client";

export function siteUrl(): string {
  return (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");
}

export type EditorialPackage = {
  articleId: string;
  slug: string;
  topic: string;
  webHeadline: string;
  printHeadline: string;
  summary50: string;
  summary150: string;
  pullQuote: string;
  byline: string;
  columnText: string;
  resourceBox: string;
  sponsorBox: string;
  disclaimer: string;
  webUrl: string;
  submissionUrl: string;
  publishedAt: string;
  plainText: string;
  html: string;
};

const DISCLAIMER =
  "This column offers general health education and is not a personal medical diagnosis. It does not replace your own doctor. In an emergency, call 911 or 988.";

function words(s: string, n: number): string {
  const w = s.split(/\s+/);
  return w.length <= n ? s : w.slice(0, n).join(" ") + "…";
}

function parseNextSteps(a: Article): string[] {
  try {
    return JSON.parse(a.nextSteps);
  } catch {
    return [];
  }
}

export function buildPackage(a: Article): EditorialPackage {
  const byline = `Answered by ${a.expertName}${a.expertCredentials ? `, ${a.expertCredentials}` : ""} · ${a.org}${sponsorSuffix(
    a.org,
  )}`;
  const webUrl = `${siteUrl()}/answers/${a.slug}`;
  const submissionUrl = `${siteUrl()}/ask`;
  const steps = parseNextSteps(a);

  const columnText = [
    `Q: ${a.question}`,
    "",
    a.shortAnswer,
    "",
    "What you can do next:",
    ...steps.map((s, i) => `${i + 1}. ${s}`),
    "",
    `When to seek urgent care: ${a.urgentCare}`,
  ].join("\n");

  const resourceBox = `Local resources: Find clinics, crisis lines, and assistance at ${siteUrl()}/resources`;
  const sponsorLabel = sponsor.enabled ? `${sponsor.name} Resources` : "Resources & next steps";
  const sponsorPhone = sponsor.enabled && sponsor.phone ? ` · Member Support ${sponsor.phone}` : " · Idaho CareLine: dial 2-1-1";
  const sponsorBox = `${sponsorLabel}: ${a.sponsorNote}${sponsorPhone}`;

  const plainText = [
    a.title.toUpperCase(),
    byline,
    `Published through Idaho Health Answers · ${formatDate(a.publishedAt)}`,
    "",
    columnText,
    "",
    sponsorBox,
    resourceBox,
    "",
    DISCLAIMER,
    "",
    `Have a health question? Ask anonymously at ${submissionUrl}`,
    `Read online: ${webUrl}`,
  ].join("\n");

  const html = `<!doctype html>
<html><head><meta charset="utf-8"><title>${escapeHtml(a.title)}</title></head>
<body style="font-family:Georgia,serif;max-width:640px;margin:0 auto;padding:24px;color:#1e2620;line-height:1.6">
  <p style="text-transform:uppercase;letter-spacing:.08em;font-size:12px;color:#16785f;font-weight:700;margin:0">Idaho Health Answers · ${escapeHtml(
    a.topic,
  )}</p>
  <h1 style="font-size:30px;line-height:1.15;margin:8px 0 6px">${escapeHtml(a.title)}</h1>
  <p style="font-size:13px;color:#6a6353;margin:0 0 20px">${escapeHtml(byline)} · ${escapeHtml(
    formatDate(a.publishedAt),
  )}</p>
  <blockquote style="background:#fbf1dc;border-radius:12px;padding:16px 18px;font-style:italic;margin:0 0 20px">“${escapeHtml(
    a.question,
  )}”</blockquote>
  <p style="font-size:18px;font-weight:600">${escapeHtml(a.shortAnswer)}</p>
  <h3>What you can do next</h3>
  <ol>${steps.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}</ol>
  <p style="background:#fceae3;border-radius:12px;padding:14px 16px"><strong>When to seek urgent care:</strong> ${escapeHtml(
    a.urgentCare,
  )}</p>
  <p style="background:#eaf1f5;border-radius:12px;padding:14px 16px"><strong>${escapeHtml(
    sponsorLabel,
  )}:</strong> ${escapeHtml(a.sponsorNote)}${escapeHtml(sponsorPhone)}</p>
  <p style="font-size:12px;color:#8a8270;border-top:1px solid #eadfcb;padding-top:14px">${escapeHtml(DISCLAIMER)}</p>
  <p style="font-size:13px"><strong>Have a health question?</strong> Ask anonymously at <a href="${submissionUrl}">${submissionUrl}</a></p>
</body></html>`;

  return {
    articleId: a.id,
    slug: a.slug,
    topic: a.topic,
    webHeadline: a.title,
    printHeadline: words(a.title, 9),
    summary50: words(a.shortAnswer, 50),
    summary150: words(`${a.shortAnswer} ${a.urgentCare}`, 150),
    pullQuote: `“${words(a.shortAnswer, 18)}”`,
    byline,
    columnText,
    resourceBox,
    sponsorBox,
    disclaimer: DISCLAIMER,
    webUrl,
    submissionUrl,
    publishedAt: a.publishedAt ? a.publishedAt.toISOString() : new Date().toISOString(),
    plainText,
    html,
  };
}

export function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));
}

/**
 * Auto-syndicate a published article to every active newspaper partner.
 * Each partner gets: an optional webhook POST, an optional email, and always a
 * pull-feed entry. Every attempt is recorded as a Delivery so staff can audit.
 */
export async function distributeArticle(articleId: string): Promise<{ deliveries: number }> {
  const article = await prisma.article.findUnique({ where: { id: articleId } });
  if (!article) return { deliveries: 0 };

  const partners = await prisma.newspaperPartner.findMany({ where: { active: true } });
  const pkg = buildPackage(article);
  let count = 0;

  for (const partner of partners) {
    // Avoid duplicate sends for the same article/partner on re-publish.
    const existing = await prisma.delivery.findFirst({
      where: { articleId, partnerId: partner.id, status: "sent" },
    });
    if (existing) continue;

    // 1) Webhook push (if configured)
    if (partner.webhookUrl) {
      const result = await pushWebhook(partner, pkg);
      await prisma.delivery.create({
        data: { articleId, partnerId: partner.id, channel: "webhook", status: result.ok ? "sent" : "failed", detail: result.detail },
      });
      count++;
    }

    // 2) Email the package (if a delivery address exists)
    if (partner.deliveryEmail) {
      const mail = await sendMail({
        to: partner.deliveryEmail,
        subject: `[Idaho Health Answers] Weekly column: ${article.title}`,
        text: pkg.plainText,
        html: pkg.html,
        attachments: [{ filename: `${article.slug}.txt`, content: pkg.plainText, contentType: "text/plain" }],
      });
      await prisma.delivery.create({
        data: {
          articleId,
          partnerId: partner.id,
          channel: "email",
          status: mail.sent ? "sent" : mailConfigured() ? "failed" : "skipped",
          detail: mail.detail,
        },
      });
      count++;
    }

    // 3) Pull feed is always available.
    await prisma.delivery.create({
      data: {
        articleId,
        partnerId: partner.id,
        channel: "feed",
        status: "sent",
        detail: `Available in feed: ${siteUrl()}/feed/${partner.feedToken}`,
      },
    });
    count++;
  }

  return { deliveries: count };
}

async function pushWebhook(partner: NewspaperPartner, pkg: EditorialPackage): Promise<{ ok: boolean; detail: string }> {
  try {
    const res = await fetch(partner.webhookUrl!, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ event: "article.published", partner: partner.name, package: pkg }),
      signal: AbortSignal.timeout(8000),
    });
    return { ok: res.ok, detail: `Webhook ${res.status}` };
  } catch (e) {
    return { ok: false, detail: `Webhook error: ${(e as Error).message}` };
  }
}
