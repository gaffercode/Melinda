import { NextResponse } from "next/server";
import { DOCTORS } from "@/data/doctors";
import { renderLlmsFullTxt } from "@/lib/markdown";
import { getNewsOrLocal } from "@/lib/news";

export const revalidate = 3600;

export async function GET() {
  const news = await getNewsOrLocal();
  const body = renderLlmsFullTxt(DOCTORS, news);
  return new NextResponse(body, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
