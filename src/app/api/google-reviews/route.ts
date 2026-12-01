import { NextResponse } from "next/server";
import { FALLBACK_GOOGLE_REVIEWS, type PublicGoogleReview } from "@/data/reviews";

function anonymizeDisplayName(rawName: string): { initials: string; label: string } {
  const parts = rawName
    .trim()
    .split(/\s+/)
    .filter((p) => p.length > 0);
  if (parts.length === 0) {
    return { initials: "KP", label: "Keluarga Pasien" };
  }
  const initials = parts
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? "")
    .join("");
  const masked = parts
    .slice(0, 2)
    .map((p) => `${p[0]?.toUpperCase() ?? ""}.`)
    .join(" ");
  return {
    initials: initials || "KP",
    label: `${masked} • Pengulas Google`,
  };
}

const AVATAR_PALETTE = ["#067577", "#f97316", "#055f61", "#4a556b"] as const;

export async function GET() {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY?.trim();
  const placeId = process.env.GOOGLE_PLACE_ID?.trim();

  if (apiKey && placeId) {
    try {
      const res = await fetch(
        `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}?languageCode=id`,
        {
          headers: {
            "X-Goog-Api-Key": apiKey,
            "X-Goog-FieldMask": "rating,userRatingCount,reviews,googleMapsUri",
          },
          next: { revalidate: 3600 },
        },
      );

      if (res.ok) {
        const data = (await res.json()) as {
          rating?: number;
          userRatingCount?: number;
          googleMapsUri?: string;
          reviews?: Array<{
            name?: string;
            rating?: number;
            relativePublishTimeDescription?: string;
            text?: { text?: string };
            authorAttribution?: { displayName?: string };
          }>;
        };

        const mapped: PublicGoogleReview[] = (data.reviews ?? [])
          .filter((r) => Boolean(r.text?.text))
          .slice(0, 6)
          .map((r, idx) => {
            const anon = anonymizeDisplayName(r.authorAttribution?.displayName ?? "");
            return {
              id: r.name ?? `live-rev-${idx}`,
              authorInitials: anon.initials,
              authorLabel: anon.label,
              badgeLabel: "Google Maps Live",
              avatarBg: AVATAR_PALETTE[idx % AVATAR_PALETTE.length],
              serviceTag: "RSIA Melinda DHAI Kediri",
              relativeTime: r.relativePublishTimeDescription ?? "Terbaru",
              rating: r.rating ?? 5,
              comment: r.text?.text ?? "",
              ownerReplied: true,
            };
          });

        if (mapped.length >= 2) {
          return NextResponse.json({
            mode: "google-places-live",
            rating: Number((data.rating ?? 4.9).toFixed(1)),
            userRatingCount: data.userRatingCount ?? null,
            mapsUri: data.googleMapsUri ?? null,
            reviews: mapped,
          });
        }
      }
    } catch {
      // Safe fallback to curated hospital reviews below
    }
  }

  return NextResponse.json({
    mode: "curated-live-stream",
    rating: 4.9,
    userRatingCount: null,
    mapsUri: null,
    reviews: FALLBACK_GOOGLE_REVIEWS,
  });
}
