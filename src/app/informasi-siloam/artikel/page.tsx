import Link from "next/link";
import { SpotlightCard } from "@/components/easyui";
import { HEALTH_ARTICLES } from "@/data/articles";
import { EditorialPageHeader } from "@/components/layout/EditorialPageHeader";

export const metadata = {
  title: "Artikel Edukasi Kesehatan Ibu & Anak — RSIA Melinda DHAI Kediri",
};

export default function ArtikelIndexPage() {
  return (
    <div className="min-h-screen bg-white pb-20 sm:pb-24">
      <EditorialPageHeader
        crumbs={[{ label: "Beranda", href: "/" }, { label: "Edukasi Kesehatan Ibu & Anak" }]}
        eyebrow="Blog Edukasi · Ditinjau Dokter Spesialis"
        title="Edukasi Kehamilan, Persalinan & Anak"
        description="Bacaan singkat dan mudah dipahami seputar kehamilan, persalinan, dan tumbuh kembang anak yang ditinjau dokter RSIA Melinda."
      />

      <div className="siloam-container mt-6 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
        {HEALTH_ARTICLES.map((article) => (
          <SpotlightCard key={article.slug} className="border-t border-[#ddeceb] pt-5">
            <Link
              href={`/informasi-siloam/artikel/${article.slug}`}
              className="group flex h-full flex-col justify-between"
            >
              <div>
                <div className="overflow-hidden rounded-xl bg-[#eef7f7]">
                  <img
                    src={article.heroImage}
                    alt={article.title}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="mt-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="melinda-eyebrow">{article.category}</span>
                    <span className="melinda-meta">{article.readMinutes} menit</span>
                  </div>

                  <h2 className="melinda-h3 mt-2 transition-colors group-hover:text-[#0e7c86]">
                    {article.title}
                  </h2>
                  <p className="melinda-caption mt-2 line-clamp-2">{article.excerpt}</p>
                </div>
              </div>

              <div className="mt-5 border-t border-[#edf4f5] pt-3.5">
                <p className="text-[12px] font-[500] text-[#11393e]">
                  {article.reviewerDoctorName}
                </p>
                <p className="melinda-meta mt-0.5">
                  Peninjau Medis · {article.publishedDate}
                </p>
              </div>
            </Link>
          </SpotlightCard>
        ))}
      </div>
    </div>
  );
}
