import { type NextRequest, NextResponse } from "next/server";
import { prefersMarkdown } from "@/lib/accept-markdown";
import { isValidIndexNowKey, matchesIndexNowKeyPath } from "@/lib/indexnow";

const BYPASS_PREFIXES = ["/_next", "/api", "/media"];
const BYPASS_EXACT = new Set([
  "/robots.txt",
  "/sitemap.xml",
  "/llms.txt",
  "/llms-full.txt",
  "/favicon.ico",
  "/site.webmanifest",
  "/privacy",
  "/contact",
]);

function appendVaryAccept(response: NextResponse): NextResponse {
  const existing = response.headers.get("vary");
  if (!existing) {
    response.headers.set("Vary", "Accept");
  } else if (!existing.toLowerCase().split(",").map((s) => s.trim()).includes("accept")) {
    response.headers.set("Vary", `${existing}, Accept`);
  }
  return response;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (request.method === "GET" || request.method === "HEAD") {
    const indexNowKey = process.env.INDEXNOW_KEY?.trim();
    if (isValidIndexNowKey(indexNowKey) && matchesIndexNowKeyPath(pathname, indexNowKey)) {
      return new NextResponse(request.method === "HEAD" ? null : indexNowKey, {
        status: 200,
        headers: {
          "Content-Type": "text/plain; charset=utf-8",
          "Cache-Control": "public, max-age=3600",
          "X-Robots-Tag": "noindex",
        },
      });
    }
  }

  if (
    BYPASS_EXACT.has(pathname) ||
    BYPASS_PREFIXES.some((prefix) => pathname.startsWith(prefix)) ||
    /\.[a-z0-9]{2,6}$/i.test(pathname)
  ) {
    return NextResponse.next();
  }

  if (request.method !== "GET" && request.method !== "HEAD") {
    return NextResponse.next();
  }

  if (prefersMarkdown(request.headers.get("accept"))) {
    const rewriteUrl = request.nextUrl.clone();
    rewriteUrl.pathname = "/api/markdown";
    rewriteUrl.searchParams.set("path", pathname);
    return NextResponse.rewrite(rewriteUrl);
  }

  return appendVaryAccept(NextResponse.next());
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|media/|favicon.ico).*)"],
};
