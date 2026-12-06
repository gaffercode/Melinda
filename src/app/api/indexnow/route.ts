import { type NextRequest, NextResponse } from "next/server";
import sitemap from "@/app/sitemap";
import {
  buildIndexNowPayload,
  INDEXNOW_ENDPOINT,
  isValidIndexNowKey,
  verifyBearerToken,
} from "@/lib/indexnow";

export const dynamic = "force-dynamic";

const SUBMIT_TIMEOUT_MS = 10_000;

export async function POST(request: NextRequest) {
  const key = process.env.INDEXNOW_KEY?.trim();
  const adminToken = process.env.INDEXNOW_ADMIN_TOKEN?.trim();

  if (!isValidIndexNowKey(key) || !adminToken) {
    return NextResponse.json(
      { ok: false, error: "IndexNow is not configured on this deployment." },
      { status: 503 },
    );
  }

  if (!verifyBearerToken(request.headers.get("authorization"), adminToken)) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  let body: { urls?: unknown[]; all?: boolean };
  try {
    body = (await request.json()) as { urls?: unknown[]; all?: boolean };
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON body" }, { status: 400 });
  }

  const candidateUrls: unknown[] = body.all
    ? (await sitemap()).map((entry) => entry.url)
    : Array.isArray(body.urls)
      ? body.urls
      : [];

  const payload = buildIndexNowPayload(key, candidateUrls as string[]);
  if (payload.urlList.length === 0) {
    return NextResponse.json(
      { ok: false, error: "No valid melinda.co.id URLs supplied." },
      { status: 400 },
    );
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), SUBMIT_TIMEOUT_MS);
  try {
    const upstream = await fetch(INDEXNOW_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    const ok = upstream.status === 200 || upstream.status === 202;
    return NextResponse.json(
      {
        ok,
        upstreamStatus: upstream.status,
        submittedCount: payload.urlList.length,
        keyLocation: payload.keyLocation,
      },
      { status: ok ? 200 : 502 },
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Failed to reach IndexNow upstream endpoint." },
      { status: 502 },
    );
  } finally {
    clearTimeout(timer);
  }
}
