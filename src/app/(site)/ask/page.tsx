import { Suspense } from "react";
import type { Metadata } from "next";
import AskForm from "@/components/AskForm";

export const metadata: Metadata = {
  title: "Ask a health question",
  description: "Ask a health question anonymously and free. A local Idaho clinician may answer it in plain language.",
};

export default function AskPage() {
  return (
    <Suspense fallback={<div className="container-x" style={{ padding: "60px 0" }} />}>
      <AskForm />
    </Suspense>
  );
}
