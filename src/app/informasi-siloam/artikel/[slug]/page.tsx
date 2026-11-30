import Link from "next/link";
import { notFound } from "next/navigation";
import { HEALTH_ARTICLES, getArticleBySlug } from "@/data/articles";
import { getDoctorBySlug } from "@/data/doctors";
import { DoctorCard } from "@/components/hospital/DoctorCard";
import { EditorialPageHeader } from "@/components/layout/EditorialPageHeader";

export function generateStaticParams() {
  return HEALTH_ARTICLES.map((a) => ({ slug: a.slug }));
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const reviewer = getDoctorBySlug(article.reviewerDoctorSlug);

  return (
    <div className="min-h-screen bg-white pb-20 sm:pb-24">
      <EditorialPageHeader
        crumbs={[
          { label: "Beranda", href: "/" },
          { label: "Edukasi Kesehatan", href: "/informasi-siloam/artikel" },
          { label: article.title },
        ]}
        eyebrow={`${article.category} · ${article.publishedDate} · ${article.readMinutes} menit baca`}
        title={article.title}
      />

      <div className="siloam-container mt-4 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        <article className="lg:col-span-8">
          <div className="overflow-hidden rounded-xl bg-[#eef7f7]">
            <img
              src={article.heroImage}
              alt={article.title}
              className="aspect-[16/9] w-full object-cover"
            />
          </div>

          <div className="mt-6 flex flex-wrap items-baseline justify-between gap-2 border-b border-[#e5f1f2] pb-5 text-[13px]">
            <span className="melinda-caption">Ditinjau secara medis oleh</span>
            <Link
              href={`/dokter/${article.reviewerDoctorSlug}`}
              className="font-[520] text-[#0b646b] hover:text-[#ee6225]"
            >
              {article.reviewerDoctorName} — {article.reviewerSpecialty}
            </Link>
          </div>

          <div className="mt-7 border-l-2 border-[#0e7c86] pl-5">
            <p className="melinda-eyebrow">Poin Penting</p>
            <ul className="melinda-body mt-3 space-y-2">
              {article.keyTakeaways.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          </div>

          <div className="mt-10 space-y-8">
            {article.sections.map((sec) => (
              <section key={sec.id} id={sec.id}>
                <h2 className="melinda-h2">{sec.heading}</h2>
                <div className="melinda-lead mt-3 space-y-4">
                  {sec.body.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          <p className="melinda-meta mt-10 border-t border-[#e5f1f2] pt-5 leading-[1.68]">
            Catatan Edukatif: Artikel ini hanya untuk informasi umum dan bukan pengganti pemeriksaan dokter. Bila ada keluhan darurat, segera ke IGD 24 Jam RSIA Melinda DHAI Kediri (0354-691016).
          </p>
        </article>

        <aside className="space-y-10 lg:col-span-4">
          <div className="border-t border-[#ddeceb] pt-5">
            <p className="melinda-eyebrow">Daftar Isi</p>
            <ul className="mt-4 space-y-2.5 text-[13px] font-[450] text-[#526075]">
              {article.sections.map((sec, idx) => (
                <li key={sec.id}>
                  <a href={`#${sec.id}`} className="inline-flex gap-2.5 hover:text-[#0b646b]">
                    <span className="text-[11px] font-[540] tabular-nums text-[#ee6225]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span>{sec.heading}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {reviewer ? (
            <div>
              <p className="melinda-eyebrow mb-3">Dokter Peninjau</p>
              <DoctorCard doctor={reviewer} />
            </div>
          ) : null}
        </aside>
      </div>
    </div>
  );
}
