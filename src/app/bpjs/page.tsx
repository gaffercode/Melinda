import { ArrowUpRight } from "lucide-react";
import { MagneticButton } from "@/components/easyui";
import { ADMEDIKA_PARTNERS } from "@/data/articles";
import { HOSPITAL_INFO, buildWhatsAppUrl } from "@/data/hospitals";
import { OFFICIAL_PARTNER_LOGOS } from "@/components/home/PartnerLogos";
import { EditorialPageHeader } from "@/components/layout/EditorialPageHeader";

export const metadata = {
  title: "Panduan BPJS Kesehatan (KRIS) & Mitra Asuransi AdMedika — RSIA Melinda DHAI Kediri",
};

const BPJS_STEPS = [
  {
    num: "01",
    text: "Pastikan kartu BPJS Kesehatan (JKN) aktif, lalu bawa KTP / KIA atau kartu digital di aplikasi Mobile JKN.",
  },
  {
    num: "02",
    text: "Untuk kontrol poli spesialis (OBGYN, Anak, Penyakit Dalam), sertakan surat rujukan aktif dari Puskesmas atau klinik FKTP.",
  },
  {
    num: "03",
    text: "Saat kondisi darurat (perdarahan hamil, tekanan darah tinggi berat, ketuban pecah, demam kejang anak), langsung datang ke IGD 24 Jam (0354-691016) tanpa surat rujukan.",
  },
  {
    num: "04",
    text: "Kamar Kelas 3 Aster sudah memenuhi standar KRIS BPJS Kesehatan yang bersih dan ber-AC.",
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
        eyebrow="Penjaminan Pasien · BPJS KRIS & 160+ Mitra"
        title="BPJS Kesehatan & Mitra Asuransi"
        description={`Panduan penggunaan BPJS Kesehatan dan asuransi rekanan untuk rawat jalan, persalinan, rawat inap, serta IGD 24 jam di ${HOSPITAL_INFO.brandName}.`}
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
          <p className="melinda-eyebrow">Partner Utama &amp; +159 Asuransi Swasta</p>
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
            <span className="text-[12.5px] font-[520] text-[var(--text-accent)]">
              +159 Asuransi Swasta &amp; Korporasi Lainnya
            </span>
          </div>
        </section>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <section className="lg:col-span-5">
            <p className="melinda-eyebrow">Peserta BPJS Kesehatan</p>
            <h2 className="melinda-h2 mt-1.5">Alur Rawat Jalan, KRIS &amp; IGD</h2>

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
          </section>

          <section className="lg:col-span-7">
            <p className="melinda-eyebrow">Asuransi &amp; Korporasi</p>
            <h2 className="melinda-h2 mt-1.5">Daftar Mitra AdMedika &amp; Asuransi</h2>
            <p className="melinda-body mt-2">
              Melayani Rawat Inap (RI) dan Rawat Jalan (RJ) bersama BPJS Kesehatan, AdMedika,
              Owlexa, Prudential, Mandiri Inhealth, BRI Life, dan 159+ asuransi swasta lainnya.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-x-8 sm:grid-cols-2">
              {ADMEDIKA_PARTNERS.map((ins) => (
                <div
                  key={ins.code}
                  className="flex items-center justify-between border-t border-[#edf4f5] py-3 text-[13.5px]"
                >
                  <span className="font-[460] text-[#11393e]">{ins.name}</span>
                  <span className="ml-3 shrink-0 text-[11px] font-[520] tracking-[0.04em] text-[#0e7c86]">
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
