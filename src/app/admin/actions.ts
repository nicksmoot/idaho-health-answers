"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { isAdmin } from "@/lib/auth";
import { distributeArticle } from "@/lib/syndication";
import { publishArticle } from "@/lib/publish";

async function requireAdmin() {
  if (!(await isAdmin())) redirect("/admin");
}

export async function setStatusAction(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") || "");
  const status = String(formData.get("status") || "");
  if (!id || !status) return;
  await prisma.question.update({ where: { id }, data: { status } });
  revalidatePath("/admin");
  redirect(`/admin?sel=${id}`);
}

export async function toggleNewspaperAction(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") || "");
  const partner = await prisma.newspaperPartner.findUnique({ where: { id } });
  if (!partner) return;
  await prisma.newspaperPartner.update({ where: { id }, data: { active: !partner.active } });
  revalidatePath("/admin/newspapers");
}

/** Create + publish an Article from a question, then auto-syndicate. */
export async function publishAction(formData: FormData) {
  await requireAdmin();
  const get = (k: string) => String(formData.get(k) || "").trim();

  const questionId = get("questionId");
  const title = get("title");
  const shortAnswer = get("shortAnswer");
  if (!title || !shortAnswer) {
    redirect(`/admin/publish/${questionId}?error=1`);
  }

  const { article } = await publishArticle({
    questionId: questionId || undefined,
    title,
    topic: get("topic"),
    question: get("question"),
    shortAnswer,
    nextSteps: get("nextSteps").split("\n"),
    urgentCare: get("urgentCare"),
    sponsorNote: get("sponsorNote"),
    expertName: get("expertName"),
    expertCredentials: get("expertCredentials"),
    org: get("org"),
    market: get("market"),
    paperName: get("paperName"),
  });

  revalidatePath("/admin");
  revalidatePath("/answers");
  revalidatePath("/");
  redirect(`/admin/newspapers?published=${article.slug}`);
}

/** Manually (re)send an already-published article to partners. */
export async function resyndicateAction(formData: FormData) {
  await requireAdmin();
  const articleId = String(formData.get("articleId") || "");
  if (articleId) await distributeArticle(articleId);
  revalidatePath("/admin/newspapers");
}
