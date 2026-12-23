import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function POST() {
  const cookieStore = await cookies();
  const token = cookieStore.get("aevrino_session")?.value;
  const apiBaseUrl = (process.env.LARAVEL_API_URL ?? "http://127.0.0.1:8000").replace(/\/$/, "");

  if (token) {
    try {
      await fetch(`${apiBaseUrl}/api/v1/auth/logout`, {
        method: "POST",
        headers: { Accept: "application/json", Authorization: `Bearer ${token}` },
        cache: "no-store",
      });
    } catch {
      // The local session cookie is cleared even if the API cannot be reached.
    }
  }

  const response = NextResponse.json({ message: "Signed out." });
  response.cookies.set("aevrino_session", "", { httpOnly: true, path: "/", maxAge: 0, sameSite: "lax", secure: process.env.NODE_ENV === "production" });
  return response;
}
