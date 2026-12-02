import { type NextRequest, NextResponse } from "next/server";
import { DOCTORS } from "@/data/doctors";
import { renderRouteMarkdown } from "@/lib/markdown";
import { getNewsOrLocal } from "@/lib/news";

export async function GET(request: NextRequest) {
  const pathParam = request.nextUrl.searchParams.get("path") ?? "/";
  const news = await getNewsOrLocal();
  const rendered = renderRouteMarkdown(pathParam, { doctors: DOCTORS, news });
  const estimatedTokens = Math.max(1, Math.ceil(rendered.body.length / 4));

  return new NextResponse(rendered.body, {
    status: rendered.status,
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      Vary: "Accept",
      "X-Markdown-Tokens": String(estimatedTokens),
      "Content-Signal": "search=yes, ai-input=yes, ai-train=no",
      "Cache-Control": rendered.status === 200 ? "public, s-maxage=300, stale-while-revalidate=600" : "no-store",
    },
  });
}
