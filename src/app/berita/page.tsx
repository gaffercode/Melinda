import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SpotlightCard } from "@/components/easyui";
import { getNews } from "@/lib/news";
import { EditorialPageHeader } from "@/components/layout/EditorialPageHeader";

export const metadata = {
  title: "Berita Melinda — Kabar Terbaru RSIA Melinda DHAI Kediri",
};

export const revalidate = 300;

export default async function BeritaIndexPage() {
  const items = await getNews();

  return (
    <div className="min-h-screen bg-white pb-20 sm:pb-24">
      <EditorialPageHeader
        crumbs={[{ label: "Beranda", href: "/" }, { label: "Berita Melinda" }]}
        eyebrow="Warta RSIA Melinda"
        title="Berita Melinda"
        description="Kabar terbaru seputar dokter spesialis, pembaruan fasilitas, layanan Rujukan Cepat, dan inovasi RSIA Melinda DHAI Kediri."
      />

      <div className="siloam-container mt-6 grid grid-cols-1 gap-x-10 gap-y-12 md:grid-cols-2">
        {items.map((news) => (
          <SpotlightCard key={news.slug} className="border-t border-[#ddeceb] pt-5">
            <article className="group relative flex h-full flex-col justify-between">
              <div>
                <Link
                  href={`/berita/${news.slug}`}
                  className="block overflow-hidden rounded-xl bg-[#eef7f7]"
                >
                  <img
                    src={news.image}
                    alt={news.title}
                    style={{ objectPosition: news.objectPosition ?? "50% 40%" }}
                    className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </Link>

                <div className="mt-4">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                    <span className="melinda-eyebrow text-[#ee6225]">{news.badge}</span>
                    <span aria-hidden="true" className="text-[#c5dbe0]">·</span>
                    <span className="melinda-meta">
                      {news.publishedDate} · {news.readMinutes} menit baca
                    </span>
                  </div>

                  <h2 className="melinda-h2 mt-2">
                    <Link
                      href={`/berita/${news.slug}`}
                      className="transition-colors group-hover:text-[#0e7c86]"
                    >
                      {news.title}
                    </Link>
                  </h2>

                  <p className="melinda-body mt-2.5">{news.excerpt}</p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#edf4f5] pt-4 text-[12.5px]">
                <Link
                  href={`/berita/${news.slug}`}
                  className="inline-flex items-center gap-1.5 font-[520] text-[#0b646b] transition-colors hover:text-[#ee6225]"
                >
                  <span>Baca Selengkapnya</span>
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.65} />
                </Link>
                {news.primaryCtaHref && news.primaryCtaLabel ? (
                  <Link
                    href={news.primaryCtaHref}
                    className="font-[500] text-[#d95218] hover:underline"
                  >
                    {news.primaryCtaLabel}
                  </Link>
                ) : null}
              </div>
            </article>
          </SpotlightCard>
        ))}
      </div>
    </div>
  );
}
