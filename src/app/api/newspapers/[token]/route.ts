import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { buildJsonFeed } from "@/lib/feed";

export const dynamic = "force-dynamic";

// Machine-readable feed a newspaper's CMS can poll to auto-ingest columns.
export async function GET(_req: Request, { params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const partner = await prisma.newspaperPartner.findUnique({ where: { feedToken: token } });
  if (!partner) return NextResponse.json({ error: "Feed not found" }, { status: 404 });

  const articles = await prisma.article.findMany({
    where: { status: "published" },
    orderBy: { publishedAt: "desc" },
    take: 50,
  });
  return NextResponse.json(buildJsonFeed(articles, { partner: partner.name, selfPath: `/api/newspapers/${token}` }));
}
