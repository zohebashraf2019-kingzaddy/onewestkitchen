import { NextResponse } from "next/server";
import { ADMIN_COOKIE, createToken, safeEqual } from "@/lib/admin-auth";

export async function POST(req: Request) {
  const password = process.env.ADMIN_PASSWORD;
  const secret = process.env.ADMIN_SESSION_SECRET;
  const url = new URL(req.url);

  if (!password || !secret) {
    return NextResponse.redirect(new URL("/admin/login?error=disabled", url), 303);
  }

  const form = await req.formData();
  const given = String(form.get("password") ?? "");

  if (!safeEqual(given, password)) {
    await new Promise((r) => setTimeout(r, 800)); // slow down guessing
    return NextResponse.redirect(new URL("/admin/login?error=invalid", url), 303);
  }

  const res = NextResponse.redirect(new URL("/admin", url), 303);
  res.cookies.set(ADMIN_COOKIE, await createToken(secret), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: 60 * 60 * 8,
  });
  return res;
}
