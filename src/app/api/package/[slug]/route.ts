import { prisma } from "@/lib/db";
import { buildPackage } from "@/lib/syndication";

export const dynamic = "force-dynamic";

// Downloadable editorial package in the requested format.
export async function GET(req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const format = new URL(req.url).searchParams.get("format") || "html";
  const article = await prisma.article.findUnique({ where: { slug } });
  if (!article || article.status !== "published") return new Response("Not found", { status: 404 });

  const pkg = buildPackage(article);

  if (format === "txt") {
    return new Response(pkg.plainText, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Content-Disposition": `attachment; filename="${slug}.txt"`,
      },
    });
  }
  if (format === "json") {
    return Response.json(pkg);
  }
  // Default: web-ready HTML (also serves as a "Save as .doc" — Word opens HTML).
  const asDoc = format === "doc";
  return new Response(pkg.html, {
    headers: {
      "Content-Type": asDoc ? "application/msword" : "text/html; charset=utf-8",
      ...(asDoc ? { "Content-Disposition": `attachment; filename="${slug}.doc"` } : {}),
    },
  });
}
