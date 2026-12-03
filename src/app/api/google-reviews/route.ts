import { NextResponse } from "next/server";
import { CURATED_GOOGLE_RATING, FALLBACK_GOOGLE_REVIEWS } from "@/data/reviews";
import { type GoogleReviewsResponse, mapPlacesResponse, type PlacesPayload } from "@/lib/google-reviews";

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
        const live = mapPlacesResponse((await res.json()) as PlacesPayload);
        if (live) return NextResponse.json(live);
        console.error("[google-reviews] places returned fewer than 2 text reviews; serving curated");
      } else {
        console.error(`[google-reviews] places unavailable: HTTP ${res.status}`);
      }
    } catch (error) {
      // Log the message only: never the key, the place id, or the request URL.
      const reason = error instanceof Error ? error.message : "unknown error";
      console.error(`[google-reviews] places unavailable: ${reason}`);
    }
  }

  return NextResponse.json({
    mode: "curated-live-stream",
    rating: CURATED_GOOGLE_RATING,
    userRatingCount: null,
    mapsUri: null,
    reviews: FALLBACK_GOOGLE_REVIEWS,
  } satisfies GoogleReviewsResponse);
}
