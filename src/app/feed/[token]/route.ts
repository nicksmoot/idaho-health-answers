import { prisma } from "@/lib/db";
import { buildRss } from "@/lib/feed";

export const dynamic = "force-dynamic";

export async function GET(_req: Request, { params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const partner = await prisma.newspaperPartner.findUnique({ where: { feedToken: token } });
  if (!partner) return new Response("Feed not found", { status: 404 });

  const articles = await prisma.article.findMany({
    where: { status: "published" },
    orderBy: { publishedAt: "desc" },
    take: 50,
  });
  const rss = buildRss(articles, {
    title: `Idaho Health Answers — Weekly Column for ${partner.name}`,
    partner: partner.name,
    selfPath: `/feed/${token}`,
  });
  return new Response(rss, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8", "Cache-Control": "public, max-age=300" },
  });
}
