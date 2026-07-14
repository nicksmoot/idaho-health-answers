import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { buildJsonFeed } from "@/lib/feed";

export const dynamic = "force-dynamic";

export async function GET() {
  const articles = await prisma.article.findMany({
    where: { status: "published" },
    orderBy: { publishedAt: "desc" },
    take: 50,
  });
  return NextResponse.json(buildJsonFeed(articles));
}
