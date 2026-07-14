import { NextResponse } from "next/server";
import { ADMIN_COOKIE, adminToken } from "@/lib/auth";

export async function POST(req: Request) {
  const form = await req.formData();
  const token = String(form.get("token") || "");
  const next = String(form.get("next") || "/admin");

  if (token !== adminToken()) {
    return NextResponse.redirect(new URL(`/admin?error=1`, req.url), { status: 303 });
  }
  const res = NextResponse.redirect(new URL(next.startsWith("/admin") ? next : "/admin", req.url), { status: 303 });
  res.cookies.set(ADMIN_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 12, // 12h shift
  });
  return res;
}

export async function DELETE(req: Request) {
  const res = NextResponse.redirect(new URL("/admin", req.url), { status: 303 });
  res.cookies.delete(ADMIN_COOKIE);
  return res;
}
