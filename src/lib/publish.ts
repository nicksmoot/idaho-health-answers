import "server-only";
import { prisma } from "./db";
import { slugify } from "./format";
import { distributeArticle } from "./syndication";

export type PublishInput = {
  questionId?: string;
  title: string;
  topic?: string;
  question?: string;
  shortAnswer: string;
  nextSteps?: string[];
  urgentCare?: string;
  sponsorNote?: string;
  expertName?: string;
  expertCredentials?: string;
  org?: string;
  market?: string;
  paperName?: string;
  color?: string;
};

function initialsFrom(name: string): string {
  const parts = name.split(/\s+/).filter(Boolean);
  const letters = parts.map((w) => w[0]).filter(Boolean).slice(-2).join("").toUpperCase();
  return letters || "IHA";
}

/**
 * Create + publish an Article, link its source question, and auto-syndicate to
 * every active newspaper partner. Shared by the admin UI and the publish API.
 */
export async function publishArticle(input: PublishInput) {
  let slug = slugify(input.title);
  if (await prisma.article.findUnique({ where: { slug } })) {
    slug = `${slug}-${Date.now().toString(36).slice(-4)}`;
  }

  const expertName = input.expertName?.trim() || "Idaho Health Answers";

  const article = await prisma.article.create({
    data: {
      slug,
      topic: input.topic?.trim() || "General Health",
      title: input.title.trim(),
      question: input.question?.trim() || "",
      shortAnswer: input.shortAnswer.trim(),
      nextSteps: JSON.stringify((input.nextSteps || []).map((s) => s.trim()).filter(Boolean)),
      urgentCare: input.urgentCare?.trim() || "",
      sponsorNote: input.sponsorNote?.trim() || "",
      expertName,
      expertCredentials: input.expertCredentials?.trim() || null,
      org: input.org?.trim() || "Idaho Health Answers",
      market: input.market?.trim() || "Statewide",
      paperName: input.paperName?.trim() || "Idaho Health Answers",
      initials: initialsFrom(expertName),
      color: input.color?.trim() || "#16785F",
      status: "published",
      publishedAt: new Date(),
    },
  });

  if (input.questionId) {
    await prisma.question
      .update({ where: { id: input.questionId }, data: { status: "Published", articleId: article.id } })
      .catch(() => {});
  }

  const { deliveries } = await distributeArticle(article.id);
  return { article, deliveries };
}
