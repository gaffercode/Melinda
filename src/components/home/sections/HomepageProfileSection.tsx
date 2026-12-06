import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HOSPITAL_INFO, NICU_BED_COUNT } from "@/data/hospitals";

export function HomepageProfileSection() {
  return (
    <section
      id="profilSingkatMelinda"
      aria-labelledby="profil-singkat-judul"
      className="border-b border-[#e2e8f0] bg-white py-14 sm:py-16"
    >
      <div className="siloam-container grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <p className="melinda-eyebrow text-[var(--text-accent)]">
            Profil Institusi · Sejak 2001
          </p>
          <h2 id="profil-singkat-judul" className="melinda-h2 mt-2">
            Profil Singkat RSIA Melinda DHAI Kediri
          </h2>
          <p className="melinda-caption mt-3">
            {HOSPITAL_INFO.legalEntity} · {HOSPITAL_INFO.accreditation}
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link
              href="/tentang-kami"
              className="inline-flex items-center gap-1.5 text-[12.5px] font-[520] text-[#067577] transition hover:text-[var(--text-accent)]"
            >
              <span>Tentang RSIA Melinda</span>
              <ArrowRight className="h-3.5 w-3.5 text-[var(--text-accent)]" />
            </Link>
            <Link
              href="/rumah-sakit"
              className="inline-flex items-center gap-1.5 text-[12.5px] font-[520] text-[#067577] transition hover:text-[var(--text-accent)]"
            >
              <span>Fasilitas &amp; Kamar</span>
              <ArrowRight className="h-3.5 w-3.5 text-[var(--text-accent)]" />
            </Link>
          </div>
        </div>

        <div className="max-w-[68ch] space-y-4 lg:col-span-8">
          <p className="melinda-body text-[15px] leading-[1.78]">
            {HOSPITAL_INFO.brandName} di bawah {HOSPITAL_INFO.legalEntity} melayani kesehatan ibu
            dan anak sejak {HOSPITAL_INFO.foundedDateDisplay} di {HOSPITAL_INFO.address}.{" "}
            {HOSPITAL_INFO.accreditation} dan dipimpin oleh {HOSPITAL_INFO.director.name}, kami
            mendampingi setiap keluarga dengan layanan ramah dan standar keselamatan medis yang
            jelas.
          </p>
          <p className="melinda-body text-[15px] leading-[1.78]">
            Didukung {HOSPITAL_INFO.bedSummary.totalBeds} tempat tidur rawat inap (VIP Tulip &amp;
            Rafflesia, Kelas 1–3 standar KRIS BPJS, {HOSPITAL_INFO.bedSummary.babyBoxes} Box Bayi,
            dan {NICU_BED_COUNT} Bed NICU), 8 depo farmasi, serta IGD dan Ambulance 24 jam (
            {HOSPITAL_INFO.admissionPhone}), kami menyediakan layanan kandungan &amp; USG 4D,
            persalinan normal dan SC ERACS, poli anak &amp; imunisasi IDAI, penyakit dalam,
            konseling laktasi, tes M-NIPT, menu Dapur Sehat Jawa, foto bayi baru lahir, serta antar
            obat Hay Melinda.
          </p>
        </div>
      </div>
    </section>
  );
}
