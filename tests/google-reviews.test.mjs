import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { registerHooks } from "node:module";
import { join } from "node:path";
import test from "node:test";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = fileURLToPath(new URL("../", import.meta.url));
const read = (rel) => readFileSync(join(ROOT, rel), "utf8");

registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier.startsWith("@/")) {
      const base = join(ROOT, "src", specifier.slice(2));
      for (const candidate of [base, `${base}.ts`, `${base}.tsx`, join(base, "index.ts")]) {
        if (existsSync(candidate)) {
          return nextResolve(pathToFileURL(candidate).href, context);
        }
      }
    }
    return nextResolve(specifier, context);
  },
});

const { mapPlacesResponse } = await import("../src/lib/google-reviews.ts");
const { CURATED_GOOGLE_RATING, FALLBACK_GOOGLE_REVIEWS } = await import("../src/data/reviews.ts");

const liveReview = (n) => ({
  name: `places/x/reviews/${n}`,
  rating: 4,
  relativePublishTimeDescription: "2 minggu lalu",
  text: { text: `Ulasan nomor ${n}` },
  authorAttribution: { displayName: "Budi Santoso" },
});

test("live Places mapping uses the Places rating and never claims an owner reply", () => {
  const out = mapPlacesResponse({ rating: 4.7, reviews: [liveReview(1), liveReview(2)] });
  assert.ok(out);
  assert.equal(out.mode, "google-places-live");
  assert.equal(out.rating, 4.7);
  assert.equal(out.reviews.length, 2);
  assert.ok(out.reviews.every((r) => r.ownerReplied === false));
});

test("live Places mapping falls back to the curated rating when Places sends none", () => {
  const out = mapPlacesResponse({ reviews: [liveReview(1), liveReview(2)] });
  assert.ok(out);
  assert.equal(out.rating, CURATED_GOOGLE_RATING);
});

test("live Places mapping does not invent recency when Places sends no publish time", () => {
  const bare = (n) => ({ ...liveReview(n), relativePublishTimeDescription: undefined });
  const out = mapPlacesResponse({ reviews: [bare(1), bare(2)] });
  assert.ok(out);
  assert.ok(out.reviews.every((r) => r.relativeTime === undefined));
});

test("live Places mapping returns null when fewer than 2 reviews carry text", () => {
  assert.equal(mapPlacesResponse({ rating: 5, reviews: [liveReview(1)] }), null);
  assert.equal(mapPlacesResponse({ rating: 5, reviews: [liveReview(1), { rating: 5 }] }), null);
});

test("curated reviews carry only confirmed claims", () => {
  assert.equal(CURATED_GOOGLE_RATING, 4.9);
  for (const rev of FALLBACK_GOOGLE_REVIEWS) {
    assert.notEqual(rev.badgeLabel, "Ulasan Terverifikasi", rev.id);
    assert.equal(rev.relativeTime, undefined, `${rev.id} must not carry a stale relative time`);
    assert.equal(rev.rating, 5, rev.id);
  }
  assert.deepEqual(
    FALLBACK_GOOGLE_REVIEWS.filter((r) => r.ownerReplied === true).map((r) => r.id),
    ["rev-eracs", "rev-obgyn", "rev-anak"],
  );
});

test("reviews section no longer renders unbacked claims", () => {
  const src = read("src/components/home/MelindaLocationAndReviews.tsx");
  for (const gone of ["Live Review Stream", "RATING_BREAKDOWN", "useState<number>(4.9)"]) {
    assert.equal(src.includes(gone), false, `must not contain ${gone}`);
  }
});

test("live Places mapping drops a review that carries no numeric rating instead of inventing 5 stars", () => {
  const unrated = { ...liveReview(9), rating: undefined };
  const out = mapPlacesResponse({ reviews: [liveReview(1), unrated, liveReview(2)] });
  assert.ok(out);
  assert.equal(out.reviews.length, 2);
  assert.ok(out.reviews.every((r) => r.rating === 4));
  assert.equal(
    out.reviews.some((r) => r.id === unrated.name),
    false,
  );
  assert.equal(mapPlacesResponse({ reviews: [liveReview(1), unrated] }), null);
});
