import { ArrowUpRight } from "lucide-react";
import { MagneticButton } from "@/components/easyui";
import { ADMEDIKA_PARTNERS } from "@/data/articles";
import { HOSPITAL_INFO, buildWhatsAppUrl } from "@/data/hospitals";
import { OFFICIAL_PARTNER_LOGOS } from "@/components/home/PartnerLogos";
import { EditorialPageHeader } from "@/components/layout/EditorialPageHeader";

export const metadata = {
  title: "BPJS Kesehatan & Asuransi | RSIA Melinda Kediri",
  description: "Cek alur rujukan BPJS Kesehatan, dokumen kunjungan, dan cara memastikan manfaat polis AdMedika atau asuransi di RSIA Melinda Kediri.",
};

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
        <section>
          <p className="melinda-eyebrow">BPJS Kesehatan &amp; Mitra Penjamin</p>
          <div className="mt-5 flex flex-wrap items-center gap-x-10 gap-y-6 border-y border-[#e4f0f1] py-7 text-[#4e5b6b]">
            {OFFICIAL_PARTNER_LOGOS.map(({ name, Logo, bpjsClass }, idx) => (
              <div
                key={name}
                title={name}
                style={{ animationDelay: `${60 + idx * 60}ms` }}
                className="inline-flex items-center"
              >
                <Logo className={bpjsClass} />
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
