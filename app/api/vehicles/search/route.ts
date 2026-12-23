import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const query = new URL(request.url).searchParams.get("q")?.trim() ?? "";
  if (query.length < 2) return NextResponse.json({ data: [] });

  const apiBaseUrl = (process.env.LARAVEL_API_URL ?? "http://127.0.0.1:8000").replace(/\/$/, "");
  const params = new URLSearchParams({ q: query, per_page: "6" });
  try {
    const response = await fetch(`${apiBaseUrl}/api/v1/us/vehicles?${params}`, {
      headers: { Accept: "application/json" },
      cache: "no-store",
      signal: AbortSignal.timeout(4500),
    });
    if (!response.ok) return NextResponse.json({ data: [] }, { status: response.status });
    const payload = await response.json() as { data?: unknown[] };
    return NextResponse.json({ data: payload.data ?? [] });
  } catch {
    return NextResponse.json({ data: [] }, { status: 502 });
  }
}
