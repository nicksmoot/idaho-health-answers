import "server-only";
import { cookies } from "next/headers";

const COOKIE = "iha_admin";

export function adminToken(): string {
  return process.env.ADMIN_TOKEN || "idaho-staff-2026";
}

export async function isAdmin(): Promise<boolean> {
  const jar = await cookies();
  return jar.get(COOKIE)?.value === adminToken();
}

export const ADMIN_COOKIE = COOKIE;
