import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb } from "@/components/easyui";
import { BlogBanner } from "@/components/layout/BlogBanner";
import { ARTICLE_CATEGORIES, HEALTH_ARTICLES } from "@/data/articles";
import type { MelindaNewsItem } from "@/data/news";
import { getNews } from "@/lib/news";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildBreadcrumbSchema } from "@/lib/schema";
import { buildPageMetadata } from "@/lib/seo";
import styles from "./editorial-feed.module.css";

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  path: "/berita",
  title: "Berita & Edukasi | RSIA Melinda DHAI Kediri",
  description:
    "Baca kabar layanan dan kegiatan RSIA Melinda DHAI Kediri, serta artikel edukasi tentang kehamilan, persalinan, anak, dan kesehatan keluarga.",
});

const editions = [
  { key: "semua", label: "Semua", href: "/berita" },
  { key: "berita", label: "Berita Melinda", href: "/berita?rubrik=berita" },
  { key: "jurnal", label: "Jurnal Kesehatan", href: "/berita?rubrik=jurnal" },
] as const;

const toNewsStory = (item: MelindaNewsItem) => ({
  href: `/berita/${item.slug}`,
  label: "Berita Melinda",
  title: item.title,
  excerpt: item.excerpt,
  image: item.image,
  imageFit: item.imageFit,
  objectPosition: item.objectPosition,
  byline: `${item.publishedDate} · ${item.readMinutes} menit baca`,
  action: item.primaryCtaHref && item.primaryCtaLabel
    ? { href: item.primaryCtaHref, label: item.primaryCtaLabel }
    : undefined,
});

const journal = HEALTH_ARTICLES.map((item) => ({
  category: item.category,
  href: `/jurnal-kesehatan/${item.slug}`,
  label: item.category,
  title: item.title,
  excerpt: item.excerpt,
  image: item.heroImage,
  byline: `Oleh ${item.author} · ${item.readMinutes} menit baca`,
}));

type NewsStory = ReturnType<typeof toNewsStory>;
type FeedStory = NewsStory | (typeof journal)[number];

// Keep each section's editorial order while alternating between sections.
const interleave = (news: NewsStory[]): FeedStory[] =>
  Array.from({ length: Math.max(news.length, journal.length) }, (_, index) =>
    [news[index], journal[index]].filter((story) => story !== undefined),
  ).flat();

function Story({ story, featured = false }: { story: FeedStory; featured?: boolean }) {
  return (
    <article className={featured ? styles.featured : styles.card}>
      <Link href={story.href} className={styles.story}>
        {"category" in story ? (
          <BlogBanner image={story.image} loading={featured ? "eager" : "lazy"} />
        ) : (
          <div className={styles.photo}>
            <img
              src={story.image}
              alt=""
              loading={featured ? "eager" : "lazy"}
              style={{
                objectPosition: story.objectPosition,
                objectFit: story.imageFit,
                backgroundColor: story.imageFit ? "white" : undefined,
              }}
            />
          </div>
        )}
        <div className={styles.copy}>
          <p className="melinda-eyebrow">{story.label}</p>
          <h2 className={featured ? "melinda-h2" : "melinda-h3"}>{story.title}</h2>
          <p className="melinda-body">{story.excerpt}</p>
          <p className="melinda-meta">{story.byline}</p>
        </div>
      </Link>
      {"action" in story && story.action ? (
        <Link href={story.action.href} className={`${styles.action} melinda-caption`}>
          {story.action.label}
        </Link>
      ) : null}
    </article>
  );
}

export default async function BeritaIndexPage({
  searchParams,
}: {
  searchParams: Promise<{ rubrik?: string | string[]; topik?: string | string[] }>;
}) {
  const { rubrik, topik } = await searchParams;
  // MelindaOS feed items first, then the local list (src/lib/news.ts).
  const news = (await getNews()).map(toNewsStory);
  const selectedTopic = ARTICLE_CATEGORIES.find((category) => category === topik);
  const edition = selectedTopic || rubrik === "jurnal" ? "jurnal" : rubrik === "berita" ? "berita" : "semua";
  const stories = edition === "jurnal" ? journal.filter((story) => !selectedTopic || story.category === selectedTopic)
    : edition === "berita" ? news
    : interleave(news);
  const [featured, ...rest] = stories;

  return (
    <div className={styles.page}>
      <JsonLd
        data={buildBreadcrumbSchema([
          { label: "Beranda", href: "/" },
          { label: "Berita & Edukasi" },
        ])}
      />
      <div className={styles.container}>
        <header>
          <Breadcrumb items={[{ label: "Beranda", href: "/" }, { label: "Berita & Edukasi" }]} />
          <div className={styles.heading}>
            <h1 className="melinda-h1">Berita &amp; Edukasi</h1>
            <p className="melinda-body">Pilih Berita Melinda untuk kabar layanan rumah sakit. Buka Jurnal Kesehatan untuk membaca topik kehamilan, persalinan, tumbuh kembang anak, dan pemeriksaan kesehatan.</p>
          </div>
        </header>

        <nav id="jurnal-kesehatan" aria-label="Rubrik" className={styles.editions}>
          {editions.map(({ key, href, label }) => (
            <Link key={key} href={href} className="melinda-body" aria-current={key === edition ? "page" : undefined}>
              {label}
            </Link>
          ))}
        </nav>

        {edition === "jurnal" ? (
          <nav aria-label="Topik artikel" className={styles.topics}>
            <Link href="/berita?rubrik=jurnal" className="melinda-caption" aria-current={selectedTopic ? undefined : "page"}>
              Semua topik
            </Link>
            {ARTICLE_CATEGORIES.map((category) => (
              <Link
                key={category}
                className="melinda-caption"
                href={{ pathname: "/berita", query: { rubrik: "jurnal", topik: category } }}
                aria-current={category === selectedTopic ? "page" : undefined}
              >
                {category}
              </Link>
            ))}
          </nav>
        ) : null}

        {edition !== "berita" ? (
          <p className={`${styles.reviewStatus} melinda-meta`}>Artikel kesehatan menunggu tinjauan medis.</p>
        ) : null}

        {featured ? <Story story={featured} featured /> : null}

        {rest.length ? (
          <div className={styles.grid}>
            {rest.map((story) => <Story key={story.href} story={story} />)}
          </div>
        ) : null}
      </div>
    </div>
  );
}
