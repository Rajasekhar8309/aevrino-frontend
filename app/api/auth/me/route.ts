import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function GET() {
  const cookieStore = await cookies();
  const token = cookieStore.get("aevrino_session")?.value;
  if (!token) return NextResponse.json({ user: null });

  const apiBaseUrl = (process.env.LARAVEL_API_URL ?? "http://127.0.0.1:8000").replace(/\/$/, "");
  try {
    const upstream = await fetch(`${apiBaseUrl}/api/v1/auth/me`, {
      headers: { Accept: "application/json", Authorization: `Bearer ${token}` },
      cache: "no-store",
    });
    if (upstream.ok) return NextResponse.json(await upstream.json());
  } catch {
    return NextResponse.json({ user: null });
  }

  const response = NextResponse.json({ user: null });
  response.cookies.set("aevrino_session", "", { httpOnly: true, path: "/", maxAge: 0, sameSite: "lax", secure: process.env.NODE_ENV === "production" });
  return response;
}
