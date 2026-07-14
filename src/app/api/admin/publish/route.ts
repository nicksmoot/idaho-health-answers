import { NextResponse } from "next/server";
import { isAdmin, adminToken } from "@/lib/auth";
import { publishArticle, type PublishInput } from "@/lib/publish";

/**
 * Programmatic publish endpoint. Auth via the admin cookie OR a bearer token
 * (Authorization: Bearer <ADMIN_TOKEN>) so an integration or scheduled job can
 * publish + auto-syndicate. Returns the new slug and delivery count.
 */
export async function POST(req: Request) {
  const bearer = req.headers.get("authorization")?.replace(/^Bearer\s+/i, "");
  const authed = (await isAdmin()) || (bearer && bearer === adminToken());
  if (!authed) return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });

  let body: PublishInput;
  try {
    body = (await req.json()) as PublishInput;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }
  if (!body.title || !body.shortAnswer) {
    return NextResponse.json({ ok: false, error: "title and shortAnswer are required" }, { status: 422 });
  }

  const { article, deliveries } = await publishArticle(body);
  return NextResponse.json({
    ok: true,
    slug: article.slug,
    url: `/answers/${article.slug}`,
    deliveries,
  });
}
