// Server-side source of Berita Melinda: the MelindaOS public feed merged with the local list.
import { MELINDA_NEWS, type MelindaNewsItem } from "@/data/news";
import { unstable_cache } from "next/cache";
import { mergeNews, readNewsFeed, toMelindaNewsItem, type PublicNewsItem } from "@/lib/news-feed";

/**
 * The last feed that passed the contract, refreshed every 300 seconds. A refresh that fails
 * keeps the previous value (Next.js 16.4.6 `unstable_cache` returns the stale entry when its
 * refresh throws), so a page rendered during an outage still has the feed items. Only a cold
 * cache with a failing feed throws. The HTTP answer itself is never cached. The value is the
 * contract's own shape; how the site displays an item is decided outside the cache.
 */
const lastGoodFeed = unstable_cache(
  async (url: string): Promise<PublicNewsItem[]> => {
    try {
      return await readNewsFeed((signal) =>
        fetch(url, { headers: { Accept: "application/json" }, signal, cache: "no-store" }),
      );
    } catch (error) {
      // Logged here, where every failed refresh passes; the reason names the status,
      // the timeout or the failing field, never feed content.
      const cause = error instanceof Error ? error.cause : undefined;
      console.error(`[news] feed unavailable: ${cause instanceof Error ? cause.message : "unknown reason"}`);
      throw error;
    }
  },
  ["melindaos-public-news-v1"],
  { revalidate: 300 },
);

/**
 * Variable unset: the local list. Variable set: feed items first, then local items.
 * Throws Error("news_feed_unavailable") only when no good feed has been read yet.
 */
export async function getNews(): Promise<readonly MelindaNewsItem[]> {
  const url = process.env.MELINDAOS_NEWS_FEED_URL?.trim();
  if (!url) return MELINDA_NEWS;
  return mergeNews((await lastGoodFeed(url)).map(toMelindaNewsItem), MELINDA_NEWS);
}

/** getNews() with every failure turned into the local list. Never throws. */
export async function getNewsOrLocal(): Promise<readonly MelindaNewsItem[]> {
  try {
    return await getNews();
  } catch {
    return MELINDA_NEWS;
  }
}

export async function getNewsBySlug(slug: string): Promise<MelindaNewsItem | undefined> {
  return (await getNews()).find((entry) => entry.slug === slug);
}
