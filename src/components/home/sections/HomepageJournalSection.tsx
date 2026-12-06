"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AnimatedTabs, SpotlightCard } from "@/components/easyui";
import { ARTICLE_CATEGORIES, HEALTH_ARTICLES } from "@/data/articles";
import { BlogBanner } from "@/components/layout/BlogBanner";

const ARTICLE_FILTER_PILLS = ["Semua", ...ARTICLE_CATEGORIES];

export function HomepageJournalSection({
  animateArticleCards,
}: {
  animateArticleCards: () => void;
}) {
  const [activeArticlePill, setActiveArticlePill] = useState<string>("Semua");

  const handleArticlePillChange = (pill: string) => {
    setActiveArticlePill(pill);
    window.requestAnimationFrame(() => animateArticleCards());
  };

  const filteredArticles = useMemo(() => {
    if (activeArticlePill === "Semua") return HEALTH_ARTICLES.slice(0, 3);
    return HEALTH_ARTICLES.filter((article) => article.category === activeArticlePill).slice(0, 3);
  }, [activeArticlePill]);

  return (
    <section id="articleHomepage" className="border-b border-[#e7eff0] bg-white py-16">
      <div className="siloam-container grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div data-article-sidebar className="lg:col-span-4">
          <p className="melinda-eyebrow text-[var(--text-accent)]">Blog · Edukasi Medis</p>
          <h2 className="melinda-h2 mt-2">
            <span className="melinda-mask">
              <span>Jurnal Kesehatan</span>
            </span>
          </h2>
          <p className="melinda-body mt-2.5">
            Pilih topik kehamilan, persalinan, kesehatan anak, atau pemeriksaan kesehatan keluarga yang ditulis dan diverifikasi oleh dr. Ferdi Iskandar, S.H., M.Kn serta telah melalui tinjauan medis tim dokter RSIA Melinda.
          </p>
          <Link
            href="/berita?rubrik=jurnal#jurnal-kesehatan"
            className="mt-4 inline-flex items-center gap-2 text-[12.5px] font-[520] text-[#067577] transition hover:text-[var(--text-accent)]"
          >
            <span>Lihat Semua Artikel</span>
            <ArrowRight className="h-4 w-4 text-[var(--text-accent)]" />
          </Link>

          <div className="my-6 h-px w-16 bg-[#e2e8f0]" />

          <p className="melinda-meta">Topik Populer</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {ARTICLE_CATEGORIES.map((topic) => (
              <Link
                key={topic}
                href={`/berita?rubrik=jurnal&topik=${encodeURIComponent(topic)}#jurnal-kesehatan`}
                className="rounded-full border border-[#e2e8f0] bg-[#f7fbfb] px-3 py-1 text-[12px] font-[440] text-[#0f172a] transition hover:border-[#078d8f] hover:bg-[#eef7f7] hover:text-[#067577]"
              >
                {topic}
              </Link>
            ))}
          </div>
        </div>

        <div className="lg:col-span-8">
          <AnimatedTabs
            variant="underline"
            renderContent={false}
            ariaLabel="Kategori artikel edukasi"
            activeTab={activeArticlePill}
            onChange={handleArticlePillChange}
            tabs={ARTICLE_FILTER_PILLS.map((pill) => ({ id: pill, label: pill }))}
          />

          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-3">
            {filteredArticles.map((art) => (
              <div key={art.slug} data-article-card className="h-full">
                <SpotlightCard className="h-full rounded-xl border border-[#e5f1f2] bg-white transition hover:border-[#b9dfe2]">
                  <Link
                    href={`/jurnal-kesehatan/${art.slug}`}
                    className="group flex h-full flex-col justify-between"
                  >
                    <div>
                      <BlogBanner
                        image={art.heroImage}
                        alt={`Ilustrasi ${art.category.toLowerCase()} — ${art.seoTitle.split(" | ")[0]}`}
                        loading="lazy"
                      />
                      <div className="p-4">
                        <span className="melinda-eyebrow">
                          {art.category}
                        </span>
                        <h3 className="melinda-h3 mt-1 line-clamp-2 group-hover:text-[#067577]">
                          {art.title}
                        </h3>
                        <p className="melinda-meta mt-2">
                          Ditulis &amp; diverifikasi oleh {art.reviewedBy}
                        </p>
                      </div>
                    </div>
                    <div className="px-4 pb-4">
                      <span className="inline-flex items-center gap-1.5 text-[12px] font-[520] text-[#067577] group-hover:text-[var(--text-accent)]">
                        <span>Selengkapnya</span>
                        <ArrowRight className="h-3.5 w-3.5 text-[var(--text-accent)]" />
                      </span>
                    </div>
                  </Link>
                </SpotlightCard>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
