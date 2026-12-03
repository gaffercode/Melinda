import { CURATED_GOOGLE_RATING, type PublicGoogleReview } from "@/data/reviews";

export interface PlacesPayload {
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
}

type RatedPlacesReview = NonNullable<PlacesPayload["reviews"]>[number] & { rating: number };

export interface GoogleReviewsResponse {
  mode: "google-places-live" | "curated-live-stream";
  rating: number;
  userRatingCount: number | null;
  mapsUri: string | null;
  reviews: readonly PublicGoogleReview[];
}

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

export function mapPlacesResponse(data: PlacesPayload): GoogleReviewsResponse | null {
  const mapped: PublicGoogleReview[] = (data.reviews ?? [])
    .filter((r): r is RatedPlacesReview => Boolean(r.text?.text) && typeof r.rating === "number")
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
        relativeTime: r.relativePublishTimeDescription,
        rating: r.rating,
        comment: r.text?.text ?? "",
        ownerReplied: false,
      };
    });

  if (mapped.length < 2) return null;

  return {
    mode: "google-places-live",
    rating: Number((data.rating ?? CURATED_GOOGLE_RATING).toFixed(1)),
    userRatingCount: data.userRatingCount ?? null,
    mapsUri: data.googleMapsUri ?? null,
    reviews: mapped,
  };
}
