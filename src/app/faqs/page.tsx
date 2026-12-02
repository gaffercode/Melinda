import { SmoothAccordion } from "@/components/easyui";
import { HOSPITAL_FAQS } from "@/data/articles";
import { HOSPITAL_INFO } from "@/data/hospitals";
import { EditorialPageHeader } from "@/components/layout/EditorialPageHeader";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  path: "/faqs",
  title: "FAQ Pendaftaran, BPJS & Kontak | RSIA Melinda Kediri",
  description:
    "Cara cek jadwal dan daftar berobat, alur BPJS dan asuransi, nomor IGD, serta informasi privasi di RSIA Melinda DHAI Kediri.",
});

export default function FaqsPage() {
  const accordionItems = HOSPITAL_FAQS.map((item, idx) => ({
    id: `faq-${idx + 1}`,
    question: item.q,
    answer: item.a,
  }));

  return (
    <div className="min-h-screen bg-white pb-20 sm:pb-24">
      <EditorialPageHeader
        crumbs={[{ label: "Beranda", href: "/" }, { label: "FAQ & Ketentuan Layanan" }]}
        eyebrow="Panduan Pasien & Kebijakan Privasi"
        title="Pertanyaan Umum Pasien dan Keluarga"
        description={`Temukan cara cek jadwal dokter, konfirmasi kunjungan, menggunakan BPJS Kesehatan atau asuransi, serta menghubungi IGD ${HOSPITAL_INFO.brandName}.`}
      />

      <div className="siloam-container mt-6 space-y-12">
        <SmoothAccordion items={accordionItems} defaultOpenId="faq-1" />

        <section className="max-w-3xl border-l-2 border-[#078d8f] pl-5">
          <p className="melinda-eyebrow">Privasi &amp; Batas Edukasi</p>
          <p className="melinda-body mt-2">
            Seluruh artikel dan kalkulator kehamilan di situs {HOSPITAL_INFO.brandName} (
            {HOSPITAL_INFO.legalEntity}) bersifat edukasi umum, bukan pengganti pemeriksaan dokter.
            Hubungi nomor resmi rumah sakit untuk menanyakan kebutuhan verifikasi dan cara menyerahkan dokumen dengan aman.
          </p>
        </section>
      </div>
    </div>
  );
}
