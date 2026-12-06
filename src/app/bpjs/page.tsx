import { ArrowUpRight } from "lucide-react";
import { MagneticButton } from "@/components/easyui";
import { ADMEDIKA_PARTNERS } from "@/data/articles";
import { HOSPITAL_INFO, buildWhatsAppUrl } from "@/data/hospitals";
import {
  PRIMARY_BPJS_PARTNER,
  SECONDARY_PARTNER_LOGOS,
} from "@/components/home/PartnerLogos";
import { EditorialPageHeader } from "@/components/layout/EditorialPageHeader";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildMedicalWebPageSchema } from "@/lib/schema";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  path: "/bpjs",
  title: "BPJS Kesehatan & Asuransi | RSIA Melinda Kediri",
  description:
    "Cek alur rujukan BPJS Kesehatan, dokumen kunjungan, dan cara memastikan manfaat polis AdMedika atau asuransi di RSIA Melinda Kediri.",
});

const BPJS_STEPS = [
  {
    num: "01",
    text: "Periksa status kepesertaan JKN dan siapkan identitas serta kartu JKN atau kartu digital di Mobile JKN.",
  },
  {
    num: "02",
    text: "Untuk kunjungan pertama ke poli spesialis, siapkan rujukan aktif dari fasilitas kesehatan tingkat pertama (FKTP). Tanyakan dokumen yang diperlukan untuk kunjungan kontrol.",
  },
  {
    num: "03",
    text: "Untuk kondisi gawat darurat, peserta JKN bisa langsung ke IGD tanpa surat rujukan. IGD RSIA Melinda buka 24 jam di 0354-691016.",
  },
  {
    num: "04",
    text: "Untuk rawat inap, tanyakan ketersediaan kamar dan alur administrasi kepada petugas pendaftaran.",
  },
] as const;

export default function BpjsAndInsurancePage() {
  const waLoaUrl = buildWhatsAppUrl(
    "Halo Admission RSIA Melinda DHAI Kediri, saya ingin cek manfaat polis Asuransi / menanyakan alur BPJS Kesehatan.",
  );

  return (
    <div className="min-h-screen bg-white pb-20 sm:pb-24">
      <JsonLd
        data={buildMedicalWebPageSchema({
          path: "/bpjs",
          name: "BPJS Kesehatan & Mitra Asuransi RSIA Melinda DHAI Kediri",
          description:
            `Panduan alur rujukan FKTP BPJS Kesehatan, IGD 24 jam tanpa rujukan, kamar KRIS BPJS, dan ${HOSPITAL_INFO.privateInsurerCount} asuransi swasta & korporasi serta AdMedika di RSIA Melinda DHAI Kediri.`,
        })}
      />
      <EditorialPageHeader
        crumbs={[{ label: "Beranda", href: "/" }, { label: "BPJS Kesehatan & Mitra Asuransi" }]}
        eyebrow="Panduan Penjaminan Pasien"
        title="BPJS Kesehatan & Mitra Asuransi"
        description={`Untuk berobat dengan BPJS Kesehatan di ${HOSPITAL_INFO.brandName}, siapkan rujukan sesuai jenis kunjungan. Jika memakai asuransi swasta, cek status rekanan dan manfaat polis sebelum datang.`}
        aside={
          <MagneticButton
            href={waLoaUrl}
            external
            className="inline-flex h-10 items-center gap-2 rounded-lg bg-[var(--text-accent)] px-4 text-[12.5px] font-[520] text-white transition-colors hover:bg-[var(--accent-hover)]"
          >
            <span>Cek Polis via WA</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.65} />
          </MagneticButton>
        }
      />

      <div className="siloam-container mt-6 space-y-16">
        <section aria-label="Ringkasan Penjaminan BPJS Kesehatan">
          <div className="max-w-3xl border-l-2 border-[#067577] bg-[#f7fafb] px-5 py-4">
            <p className="melinda-eyebrow text-[#067577]">Jawaban Singkat</p>
            <h2 className="melinda-h3 mt-1">
              Apakah RSIA Melinda DHAI Kediri menerima BPJS Kesehatan?
            </h2>
            <p className="melinda-body mt-1.5">
              Ya. {HOSPITAL_INFO.brandName} adalah fasilitas kesehatan rujukan tingkat lanjut (FKRTL)
              mitra resmi BPJS Kesehatan di Kota Kediri yang melayani poli spesialis dengan rujukan
              FKTP, gawat darurat IGD 24 jam tanpa surat rujukan di {HOSPITAL_INFO.admissionPhone},
              persalinan, NICU, serta kamar rawat inap Kelas 3 standar KRIS bersama {HOSPITAL_INFO.privateInsurerCount} asuransi swasta &amp; korporasi
              dan jaringan AdMedika.
            </p>
          </div>
        </section>

        <section>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="melinda-eyebrow">Mitra Utama &amp; {HOSPITAL_INFO.privateInsurerCount} Asuransi Swasta</p>
            <span className="text-[12.5px] font-[520] text-[var(--text-accent)]">
              BPJS Kesehatan · Asuransi · TPA · Lab Klinik · PMI · Perbankan
            </span>
          </div>

          <div className="mt-5 flex flex-col items-start justify-between gap-4 border border-[#cce4e5] bg-[#f7fafb] px-5 py-5 sm:flex-row sm:items-center sm:px-7 sm:py-6">
            <div>
              <p className="text-[11px] font-[560] tracking-[0.12em] text-[#067577] uppercase">
                Mitra Utama Kami
              </p>
              <h2 className="mt-1 text-[20px] font-[520] tracking-[-0.02em] text-[#0f172a] sm:text-[24px]">
                BPJS Kesehatan
              </h2>
              <p className="melinda-body mt-1 max-w-xl">
                RSIA Melinda DHAI Kediri bermitra utama dengan BPJS Kesehatan (JKN) untuk layanan
                poli spesialis, persalinan, IGD 24 jam, dan rawat inap standar KRIS.
              </p>
            </div>
            <img
              src={PRIMARY_BPJS_PARTNER.src}
              alt={PRIMARY_BPJS_PARTNER.name}
              width={200}
              height={54}
              loading="eager"
              decoding="async"
              className="h-[44px] w-auto shrink-0 object-contain sm:h-[54px]"
            />
          </div>

          <div className="grid grid-cols-2 border-l border-[#e2e8f0] sm:grid-cols-3 md:grid-cols-6">
            {SECONDARY_PARTNER_LOGOS.map(({ slug, name, src, bpjsClass }) => (
              <div
                key={slug}
                title={name}
                className="flex h-[70px] items-center justify-center border-r border-b border-[#e2e8f0] bg-white px-3.5 py-3 transition-colors duration-150 hover:bg-[#f7fafb]"
              >
                <img
                  src={src}
                  alt={name}
                  width={140}
                  height={40}
                  loading="lazy"
                  decoding="async"
                  className={`${bpjsClass} h-auto w-auto object-contain`}
                />
              </div>
            ))}
          </div>
        </section>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <section className="lg:col-span-5">
            <p className="melinda-eyebrow">Peserta BPJS Kesehatan</p>
            <h2 className="melinda-h2 mt-1.5">Cara Berobat dengan BPJS Kesehatan</h2>

            <ol className="mt-6 space-y-5">
              {BPJS_STEPS.map((step) => (
                <li
                  key={step.num}
                  className="melinda-body flex items-start gap-3.5 border-t border-[#edf4f5] pt-4"
                >
                  <span className="mt-0.5 text-[11.5px] font-[540] tabular-nums text-[var(--text-accent)]">
                    {step.num}
                  </span>
                  <span>{step.text}</span>
                </li>
              ))}
            </ol>
            <a
              href="https://bpjs-kesehatan.go.id/user-manual-mobile-jkn/mobilejkn/antreanfkrtl.html"
              className="patient-inline-action mt-4 inline-block"
            >
              Panduan antrean rumah sakit di Mobile JKN
            </a>
          </section>

          <section className="lg:col-span-7">
            <p className="melinda-eyebrow">Asuransi &amp; Korporasi</p>
            <h2 className="melinda-h2 mt-1.5">Daftar Mitra AdMedika &amp; Asuransi</h2>
            <p className="melinda-body mt-2">
              Pada daftar ini, RI berarti rawat inap dan RJ berarti rawat jalan. Manfaat yang berlaku mengikuti polis masing-masing. Hubungi pendaftaran untuk memeriksa penjaminan dan dokumen yang diperlukan.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-x-8 sm:grid-cols-2">
              {ADMEDIKA_PARTNERS.map((ins) => (
                <div
                  key={ins.code}
                  className="flex items-center justify-between border-t border-[#edf4f5] py-3 text-[13.5px]"
                >
                  <span className="font-[460] text-[#0f172a]">{ins.name}</span>
                  <span className="ml-3 shrink-0 text-[11px] font-[520] tracking-[0.04em] text-[#067577]">
                    {ins.ri && ins.rj ? "RI & RJ" : "RI"}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
