import { CARE_COMMITMENTS } from "@/data/articles";
import { HOSPITAL_INFO } from "@/data/hospitals";
import { EditorialPageHeader } from "@/components/layout/EditorialPageHeader";

export const metadata = {
  title: "Sambutan Direktur & Pelayanan Keluarga | RSIA Melinda Kediri",
  description: "Baca sambutan Direktur Utama dan kenali komitmen pelayanan serta pendampingan ibu dan anak di RSIA Melinda DHAI Kediri.",
};

export default function CeritaPasienPage() {
  return (
    <div className="min-h-screen bg-white pb-20 sm:pb-24">
      <EditorialPageHeader
        crumbs={[{ label: "Beranda", href: "/" }, { label: "Sambutan & Pelayanan Keluarga" }]}
        eyebrow="Joyful Service, Familial Commitment · Sejak 2001"
        title="Sambutan Direktur Utama & Pelayanan Keluarga"
        description={`Baca sambutan Direktur Utama ${HOSPITAL_INFO.brandName} dan kenali peran Komite Medik serta layanan yang mendampingi keluarga dari kehamilan hingga menyusui.`}
      />

      <div className="siloam-container mt-6 space-y-16 sm:space-y-20">
        {/* Verbatim Director Welcome Message (DO NOT ALTER COPY) */}
        <section className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <div className="overflow-hidden rounded-xl bg-[#eef7f7]">
              <img
                src={HOSPITAL_INFO.director.photo}
                alt={HOSPITAL_INFO.director.name}
                className="aspect-[4/5] w-full object-cover object-top"
              />
            </div>
            <div className="mt-5">
              <p className="melinda-h3">{HOSPITAL_INFO.director.name}</p>
              <p className="melinda-caption mt-0.5 text-[#067577]">
                {HOSPITAL_INFO.director.role}
              </p>
              <img
                src={HOSPITAL_INFO.director.signature}
                alt={`Tanda tangan ${HOSPITAL_INFO.director.name}`}
                className="mt-4 h-12 object-contain opacity-85"
              />
            </div>
          </div>

          <div className="lg:col-span-8">
            <p className="melinda-eyebrow">Sambutan Direktur Utama</p>
            <div className="melinda-lead mt-5 space-y-4">
              {HOSPITAL_INFO.director.welcomeParagraphs.map((paragraph, idx) => (
                <p
                  key={paragraph}
                  className={idx === 0 ? "melinda-h3 text-[#0f172a]" : undefined}
                >
                  {paragraph}
                </p>
              ))}
              <p className="font-medium text-[#0f172a]">{HOSPITAL_INFO.director.welcomeClosing}</p>
            </div>
            <div className="mt-7 border-t border-[#edf4f5] pt-5">
              <p className="melinda-body font-[480] text-[#0f172a]">
                {HOSPITAL_INFO.director.welcomeSignoff}
              </p>
              <p className="melinda-h3 mt-1 text-[#067577]">
                {HOSPITAL_INFO.director.name}
              </p>
              <p className="melinda-caption">{HOSPITAL_INFO.director.welcomeSignatureTitle}</p>
            </div>
          </div>
        </section>

        <section>
          <div aria-hidden="true" className="melinda-editorial-rule mb-6" />
          <p className="melinda-eyebrow">Pelayanan Ibu &amp; Anak</p>
          <h2 className="melinda-h2 mt-1.5">Komitmen Pelayanan untuk Keluarga</h2>

          <div className="mt-8 grid grid-cols-1 gap-x-10 gap-y-10 lg:grid-cols-3">
            {CARE_COMMITMENTS.map((story) => (
              <article
                key={story.slug}
                className="flex flex-col justify-between border-t border-[#ddeceb] pt-5"
              >
                <div>
                  <span className="melinda-eyebrow">{story.coeLabel}</span>
                  <h3 className="melinda-h3 mt-2">{story.headline}</h3>
                  <p className="melinda-caption mt-3">{story.summary}</p>
                </div>

                <div className="mt-6 border-t border-[#edf4f5] pt-4 text-[12px]">
                  <p className="font-[520] text-[#0f172a]">{story.attribution}</p>
                  <p className="melinda-meta mt-0.5">
                    {story.role}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
