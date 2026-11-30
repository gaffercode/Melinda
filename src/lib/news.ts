// Server-side source of Berita Melinda: the MelindaOS public feed merged with the local list.
import { MELINDA_NEWS, type MelindaNewsItem } from "@/data/news";
import { mergeNews, readNewsFeed } from "@/lib/news-feed";

/**
 * Variable unset: the local list. Variable set: feed items first, then local items.
 * Throws Error("news_feed_unavailable") when the feed cannot be read, so a page under
 * revalidation keeps its last good render instead of dropping the feed items. The reason
 * is logged here: it names the status, the timeout or the failing field, never feed content.
 */
export async function getNews(): Promise<readonly MelindaNewsItem[]> {
  const url = process.env.MELINDAOS_NEWS_FEED_URL?.trim();
  if (!url) return MELINDA_NEWS;
  try {
    const feed = await readNewsFeed((signal) =>
      fetch(url, { headers: { Accept: "application/json" }, signal, next: { revalidate: 300 } }),
    );
    return mergeNews(feed, MELINDA_NEWS);
  } catch (error) {
    const cause = error instanceof Error ? error.cause : undefined;
    console.error(`[news] feed unavailable: ${cause instanceof Error ? cause.message : "unknown reason"}`);
    throw error;
  }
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
