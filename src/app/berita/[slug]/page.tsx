import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { MagneticButton } from "@/components/easyui";
import { MELINDAOS_NEWS_SLUG } from "@/data/news";
import { getNews, getNewsBySlug } from "@/lib/news";
import { EditorialPageHeader } from "@/components/layout/EditorialPageHeader";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildNewsArticleSchema } from "@/lib/schema";
import { buildPageMetadata, buildSeoTitle } from "@/lib/seo";
import { MelindaArchitecture } from "./MelindaArchitecture";

export const revalidate = 300;

// Every item known at build time, feed items included, so each has a stored render to fall
// back on while the feed is down. An item published later is rendered on its first request.
export async function generateStaticParams() {
  return (await getNews()).map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const news = await getNewsBySlug((await params).slug);
  if (!news) return {};
  return buildPageMetadata({
    path: `/berita/${news.slug}`,
    title: buildSeoTitle(news.title),
    description: news.excerpt,
    image: news.image,
    imageAlt: news.imageAlt ?? news.title,
    type: "article",
    publishedTime: news.publishedAtIso,
    modifiedTime: news.publishedAtIso,
    section: news.badge,
  });
}

export default async function BeritaDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const news = await getNewsBySlug(slug);
  if (!news) notFound();

  const otherNews = (await getNews()).filter((item) => item.slug !== news.slug);

  return (
    <div className="min-h-screen bg-white pb-20 sm:pb-24">
      <JsonLd data={buildNewsArticleSchema(news)} />
      <EditorialPageHeader
        crumbs={[
          { label: "Beranda", href: "/" },
          { label: "Berita Melinda", href: "/berita" },
          { label: news.title },
        ]}
        eyebrow={`Berita Melinda · ${news.badge} · ${news.publishedDate} · ${news.readMinutes} menit baca`}
        title={news.title}
        description={news.excerpt}
      />

      <div className="siloam-container mt-4 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        <article className="lg:col-span-8">
          <figure>
            <div className={`overflow-hidden rounded-xl ${news.imageFit ? "bg-white" : "bg-[#eef7f7]"}`}>
              <img
                src={news.image}
                alt={news.imageAlt ?? news.title}
                width={1200}
                height={675}
                decoding="async"
                style={{
                  objectFit: news.imageFit ?? "cover",
                  objectPosition: news.objectPosition ?? (news.imageFit ? "center" : "50% 35%"),
                }}
                className="aspect-[16/9] w-full"
              />
            </div>
            {news.imageCaption ? (
              <figcaption className="melinda-caption mt-2">{news.imageCaption}</figcaption>
            ) : null}
          </figure>

          {news.highlights.length > 0 ? (
            <div className="mt-8 border-y border-[#e2efef] py-6">
              <p className="melinda-eyebrow text-[var(--text-accent)]">Sorotan Utama</p>
              <ul className="melinda-body mt-3.5 space-y-2.5">
                {news.highlights.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <span className="mt-[9px] h-[3px] w-2 shrink-0 rounded-full bg-[#078d8f]/75" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          <div className="melinda-body mt-8 space-y-5">
            {news.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          {slug === MELINDAOS_NEWS_SLUG ? <MelindaArchitecture /> : null}

          {news.sections?.map((section) => (
            <section key={section.heading} className="mt-8">
              <h2 className="melinda-h2">{section.heading}</h2>
              <div className="melinda-body mt-3 space-y-4">
                {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
            </section>
          ))}

          {news.primaryCtaHref && news.primaryCtaLabel ? (
            <div className="mt-10 border-t border-[#e5f1f2] pt-6">
              <MagneticButton
                href={news.primaryCtaHref}
                className="inline-flex h-10.5 items-center gap-2 rounded-lg bg-[var(--text-accent)] px-5 text-[13px] font-[520] text-white transition-colors hover:bg-[var(--accent-hover)]"
              >
                <span>{news.primaryCtaLabel}</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.65} />
              </MagneticButton>
            </div>
          ) : null}
        </article>

        <aside className="space-y-8 lg:col-span-4">
          <div className="border-t border-[#ddeceb] pt-5">
            <h2 className="melinda-eyebrow">Berita Melinda Lainnya</h2>
            <div className="mt-4 divide-y divide-[#edf4f5]">
              {otherNews.map((item) => (
                <Link key={item.slug} href={`/berita/${item.slug}`} className="group block py-4 first:pt-0">
                  <span className="melinda-eyebrow text-[var(--text-accent)]">{item.badge}</span>
                  <h3 className="melinda-h3 mt-1 transition-colors group-hover:text-[#067577]">
                    {item.title}
                  </h3>
                </Link>
              ))}
            </div>
          </div>

          <div className="border-t border-[#f97316] bg-[#fffaf7] p-6">
            <p className="melinda-eyebrow text-[var(--text-accent)]">Jejaring Bidan &amp; Faskes</p>
            <h2 className="melinda-h3 mt-1.5">Rujukan Cepat 1 Halaman Tanpa Login</h2>
            <p className="melinda-caption mt-2">
              Kirim kabar awal langsung ke tim IGD, Kamar Bersalin, dan NICU 24 jam.
            </p>
            <Link
              href="/rujukan-cepat"
              className="mt-4 inline-flex items-center gap-1.5 text-[12.5px] font-[520] text-[var(--text-accent)] hover:underline"
            >
              <span>Buka Rujukan Cepat</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.65} />
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
