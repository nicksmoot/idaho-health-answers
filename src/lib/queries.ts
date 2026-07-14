import "server-only";
import { prisma } from "./db";
import type { Article } from "@prisma/client";

export type ArticleView = Omit<Article, "nextSteps"> & { nextSteps: string[] };

function toView(a: Article): ArticleView {
  let nextSteps: string[] = [];
  try {
    nextSteps = JSON.parse(a.nextSteps);
  } catch {
    nextSteps = [];
  }
  return { ...a, nextSteps };
}

export async function getPublishedArticles(): Promise<ArticleView[]> {
  const rows = await prisma.article.findMany({
    where: { status: "published" },
    orderBy: [{ publishedAt: "desc" }, { createdAt: "desc" }],
  });
  return rows.map(toView);
}

export async function getTrending(limit = 3): Promise<ArticleView[]> {
  const rows = await prisma.article.findMany({
    where: { status: "published" },
    orderBy: [{ helpful: "desc" }, { publishedAt: "desc" }],
    take: limit,
  });
  return rows.map(toView);
}

export async function getArticleBySlug(slug: string): Promise<ArticleView | null> {
  const a = await prisma.article.findUnique({ where: { slug } });
  return a ? toView(a) : null;
}

export async function getRelated(slug: string, limit = 2): Promise<ArticleView[]> {
  const rows = await prisma.article.findMany({
    where: { status: "published", NOT: { slug } },
    orderBy: { publishedAt: "desc" },
    take: limit,
  });
  return rows.map(toView);
}

export function getExperts() {
  return prisma.expert.findMany({ orderBy: { answered: "desc" } });
}

export function getClinics() {
  return prisma.clinic.findMany({ orderBy: [{ anchor: "desc" }, { name: "asc" }] });
}

export function getResources() {
  return prisma.resource.findMany({ orderBy: { createdAt: "asc" } });
}

export function getNewspapers() {
  return prisma.newspaperPartner.findMany({
    where: { active: true },
    orderBy: { createdAt: "asc" },
  });
}
