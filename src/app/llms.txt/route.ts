import { NextResponse } from "next/server";
import { DOCTORS } from "@/data/doctors";
import { renderLlmsTxt } from "@/lib/markdown";

export const revalidate = 3600;

export function GET() {
  const body = renderLlmsTxt(DOCTORS);
  return new NextResponse(body, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
