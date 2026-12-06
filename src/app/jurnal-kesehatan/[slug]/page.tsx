import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleProgress } from "@/components/easeui/ArticleProgress";
import { BlogBanner } from "@/components/layout/BlogBanner";
import { EditorialPageHeader } from "@/components/layout/EditorialPageHeader";
import { JsonLd } from "@/components/seo/JsonLd";
import { getArticleBySlug, HEALTH_ARTICLES, type HealthArticle } from "@/data/articles";
import { HOSPITAL_INFO } from "@/data/hospitals";
import { buildMedicalWebPageSchema } from "@/lib/schema";
import { buildAbsoluteUrl, buildPageMetadata } from "@/lib/seo";
import styles from "../article-editorial.module.css";

const articleIndex = "/berita?rubrik=jurnal#jurnal-kesehatan";
const readingId = "reading-article";

const ID_MONTHS = [
  "Januari", "Februari", "Maret", "April", "Mei", "Juni",
  "Juli", "Agustus", "September", "Oktober", "November", "Desember",
] as const;

function formatIndonesianIsoDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d || m < 1 || m > 12) return iso;
  return `${d} ${ID_MONTHS[m - 1]} ${y}`;
}

type ArticlePageProps = { params: Promise<{ slug: string }> };
type ArticleBlock = HealthArticle["blocks"][number];

export function generateStaticParams() {
  return HEALTH_ARTICLES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const article = getArticleBySlug((await params).slug);
  if (!article) return {};

  return buildPageMetadata({
    path: `/jurnal-kesehatan/${article.slug}`,
    title: article.seoTitle,
    description: article.excerpt,
    image: article.heroImage,
    type: "article",
    publishedTime: article.publishedAtIso,
    modifiedTime: article.lastReviewedIso,
    section: article.category,
    authors: [{ name: article.author, url: buildAbsoluteUrl("/tentang-kami#sambutan") }],
  });
}

function ReadingBlock({ block }: { block: ArticleBlock }) {
  switch (block.kind) {
    case "heading": {
      const Heading = `h${block.level}` as const;
      return <Heading id={block.id} className={block.level === 2 ? "melinda-h2" : "melinda-h3"}>{block.text}</Heading>;
    }
    case "list": {
      const List = block.ordered ? "ol" : "ul";
      return <List>{block.items.map((item) => <li key={item}>{item}</li>)}</List>;
    }
    case "quote":
      return <blockquote>{block.text}</blockquote>;
    case "paragraph":
      return <p>{block.text}</p>;
  }
}

export default async function ArticleDetailPage({ params }: ArticlePageProps) {
  const article = getArticleBySlug((await params).slug);
  if (!article) notFound();

  const headings = article.blocks.filter((block) => block.kind === "heading");
  const majorHeadings = headings.filter((heading) => heading.level === 2);
  const toc = majorHeadings.length > 0 ? majorHeadings : headings;
  const related = HEALTH_ARTICLES.filter((item) => item.slug !== article.slug)
    .sort((first, second) =>
      Number(second.category === article.category) - Number(first.category === article.category),
    )
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-white pb-20 sm:pb-24">
      <JsonLd
        data={buildMedicalWebPageSchema({
          path: `/jurnal-kesehatan/${article.slug}`,
          name: article.title,
          description: article.answerFirstSummary,
          authorName: article.author,
          datePublished: article.publishedAtIso,
          dateModified: article.lastReviewedIso,
          lastReviewed: article.lastReviewedIso,
          reviewedByName: article.reviewedBy,
          reviewedByRole: "Direktur Utama RSIA Melinda DHAI Kediri",
          citations: article.editorialSources?.map((source) => source.href),
          image: article.heroImage,
        })}
      />
      <article id={readingId}>
        <ArticleProgress articleId={readingId} />
        <EditorialPageHeader
          crumbs={[
            { label: "Beranda", href: "/" },
            { label: "Jurnal Kesehatan", href: articleIndex },
            { label: article.category, href: `/berita?rubrik=jurnal&topik=${encodeURIComponent(article.category)}#jurnal-kesehatan` },
            { label: article.title },
          ]}
          eyebrow={article.category}
          title={article.title}
          description={article.excerpt}
          descriptionVariant="body"
          whiteBackground
        />

        <div className={`siloam-container mt-4 ${styles.readingLayout}`}>
          <div className={styles.banner}>
            <div className="overflow-hidden rounded-xl">
              <BlogBanner image={article.heroImage} alt={article.title} loading="eager" />
            </div>
            <div className={styles.byline}>
              <p className="melinda-meta text-[var(--primary-ink)]">
                Ditulis dan diverifikasi secara medis oleh{" "}
                <Link
                  href="/tentang-kami#sambutan"
                  className="font-[560] text-[var(--text-title)] underline-offset-4 hover:text-[#067577] hover:underline"
                >
                  {article.reviewedBy}
                </Link>
              </p>
              <p className="melinda-meta">
                {article.readMinutes} menit baca · Diperbarui{" "}
                <time dateTime={article.lastReviewedIso}>
                  {formatIndonesianIsoDate(article.lastReviewedIso)}
                </time>
              </p>
            </div>
          </div>
          {toc.length ? (
            <aside className={styles.articleSidebar}>
              <nav className={styles.toc} aria-labelledby="article-contents">
                <h2 id="article-contents" className="melinda-h3">Daftar isi</h2>
                <ul>
                  {toc.map((heading) => (
                    <li key={heading.id}>
                      <a href={`#${heading.id}`} className="melinda-body">{heading.text}</a>
                    </li>
                  ))}
                </ul>
              </nav>
            </aside>
          ) : null}
          <div className={styles.readingColumn}>
            <section className={`${styles.answerSummary} melinda-body`} aria-label="Ringkasan singkat">
              <p className="melinda-eyebrow">Ringkasan singkat</p>
              <p>{article.answerFirstSummary}</p>
            </section>
            {article.editorialNote ? (
              <aside className={`${styles.editorialNote} melinda-body`} aria-label="Catatan editorial">
                <p className="melinda-eyebrow">Catatan editorial</p>
                <p>{article.editorialNote}</p>
                {article.editorialSources?.length ? (
                  <ul>
                    {article.editorialSources.map((source) => (
                      <li key={source.href}>
                        <a href={source.href}>{source.label}</a>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </aside>
            ) : null}
            <div id="manuscript" className={`${styles.prose} melinda-body`}>
              {article.blocks.map((block) => (
                <ReadingBlock
                  key={block.kind === "heading" ? block.id : block.kind === "list" ? block.items.join("|") : block.text}
                  block={block}
                />
              ))}
            </div>
            <p className={`${styles.disclaimer} melinda-caption`}>
              Artikel edukasi kesehatan ini ditulis dan diverifikasi oleh {article.reviewedBy}{" "}
              (Direktur Utama RSIA Melinda DHAI Kediri). Informasi ini bersifat edukatif dan tidak
              menggantikan konsultasi, diagnosis, atau perawatan medis langsung. Bila ada keluhan
              darurat, hubungi IGD 24 Jam RSIA Melinda DHAI Kediri di{" "}
              <a href={HOSPITAL_INFO.admissionTelHref}>{HOSPITAL_INFO.admissionPhone}</a>.
            </p>
          </div>
        </div>
      </article>

      {related.length ? (
        <section className={`siloam-container ${styles.related}`} aria-labelledby="article-related">
          <div className={styles.relatedHeader}>
            <h2 id="article-related" className="melinda-h2">Baca juga</h2>
            <Link href={articleIndex} className="melinda-caption">Semua artikel <span aria-hidden="true">→</span></Link>
          </div>
          <ul>
            {related.map((item) => (
              <li key={item.slug}>
                <Link href={`/jurnal-kesehatan/${item.slug}`}>
                  <span className="melinda-eyebrow">{item.category}</span>
                  <span className="melinda-h3">{item.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}
