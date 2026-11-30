// Server-side source of Berita Melinda: the MelindaOS public feed merged with the local list.
import { MELINDA_NEWS, type MelindaNewsItem } from "@/data/news";
import { mergeNews, parsePublicNewsFeed, toMelindaNewsItem } from "@/lib/news-feed";

/**
 * Variable unset: the local list. Variable set: feed items first, then local items.
 * Throws Error("news_feed_unavailable") when the feed cannot be read, so a page under
 * revalidation keeps its last good render instead of dropping the feed items.
 */
export async function getNews(): Promise<readonly MelindaNewsItem[]> {
  const url = process.env.MELINDAOS_NEWS_FEED_URL?.trim();
  if (!url) return MELINDA_NEWS;
  try {
    const response = await fetch(url, {
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(4000),
      next: { revalidate: 300 },
    });
    if (response.status !== 200) throw new Error(`status ${response.status}`);
    const feed = parsePublicNewsFeed(await response.json()).map(toMelindaNewsItem);
    return mergeNews(feed, MELINDA_NEWS);
  } catch {
    throw new Error("news_feed_unavailable");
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
