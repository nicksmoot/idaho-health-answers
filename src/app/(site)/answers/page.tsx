import { Suspense } from "react";
import type { Metadata } from "next";
import AnswersBrowser from "@/components/AnswersBrowser";
import { getPublishedArticles } from "@/lib/queries";

export const metadata: Metadata = {
  title: "Browse trusted answers",
  description: "Real questions from Idaho residents, answered by local clinicians in plain language.",
};

export const dynamic = "force-dynamic";

export default async function AnswersPage() {
  const articles = await getPublishedArticles();
  return (
    <Suspense fallback={<div className="container-x" style={{ padding: "60px 0" }} />}>
      <AnswersBrowser articles={articles} />
    </Suspense>
  );
}
