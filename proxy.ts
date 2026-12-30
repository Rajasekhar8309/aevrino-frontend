import { NextResponse, type NextRequest } from "next/server";

export const config = { matcher: "/" };

export function proxy(request: NextRequest) {
  const quality = new Map<string, number>();
  for (const value of (request.headers.get("accept") ?? "").toLowerCase().split(",")) {
    const [type, ...params] = value.trim().split(/\s*;\s*/);
    const q = params.find(p => p.startsWith("q="));
    quality.set(type, q ? Number(q.slice(2)) : 1);
  }
  const markdown = quality.get("text/markdown") ?? 0;
  const html = quality.get("text/html") ?? 0;
  const useMarkdown = markdown > 0 && markdown >= html && !request.headers.has("rsc");
  const response = useMarkdown
    ? NextResponse.rewrite(new URL("/home-markdown", request.url))
    : NextResponse.next();
  response.headers.append("Vary", "Accept");
  return response;
}
