import { NextResponse } from "next/server";

const apiBaseUrl = (process.env.LARAVEL_API_URL ?? "http://127.0.0.1:8000").replace(/\/$/, "");
const sessionCookie = "aevrino_session";

type AuthEndpoint = "register" | "login";

export async function submitAuth(request: Request, endpoint: AuthEndpoint) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: "Enter your account details and try again." }, { status: 400 });
  }

  let upstream: Response;
  try {
    upstream = await fetch(`${apiBaseUrl}/api/v1/auth/${endpoint}`, {
      method: "POST",
      headers: { Accept: "application/json", "Content-Type": "application/json" },
      body: JSON.stringify(body),
      cache: "no-store",
    });
  } catch {
    return NextResponse.json({ message: "The account service is unavailable. Please try again shortly." }, { status: 503 });
  }

  const payload = await upstream.json().catch(() => ({})) as {
    token?: string;
    user?: { id: number; name: string; email: string };
    message?: string;
    errors?: Record<string, string[]>;
  };

  if (!upstream.ok) {
    return NextResponse.json(payload, { status: upstream.status });
  }

  if (!payload.token || !payload.user) {
    return NextResponse.json({ message: "The account service returned an unexpected response." }, { status: 502 });
  }

  const rememberSession = typeof body === "object" && body !== null && "remember" in body && body.remember === true;
  const response = NextResponse.json({ user: payload.user }, { status: upstream.status });
  response.cookies.set(sessionCookie, payload.token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    ...(rememberSession ? { maxAge: 60 * 60 * 24 * 30 } : {}),
  });
  return response;
}
