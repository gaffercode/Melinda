import { SmoothAccordion } from "@/components/easyui";
import { HOSPITAL_FAQS } from "@/data/articles";
import { HOSPITAL_INFO } from "@/data/hospitals";
import { EditorialPageHeader } from "@/components/layout/EditorialPageHeader";

export const metadata = {
  title: "FAQ, Syarat Ketentuan & Kebijakan Privasi — RSIA Melinda DHAI Kediri",
};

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
        title="Pertanyaan Umum & Privasi Pasien"
        description={`Jawaban singkat seputar pendaftaran, BPJS Kesehatan, asuransi AdMedika, dan kerahasiaan data pasien di ${HOSPITAL_INFO.brandName}.`}
      />

      <div className="siloam-container mt-6 space-y-12">
        <SmoothAccordion items={accordionItems} defaultOpenId="faq-1" />

        <section className="max-w-3xl border-l-2 border-[#0e7c86] pl-5">
          <p className="melinda-eyebrow">Privasi &amp; Batas Edukasi</p>
          <p className="melinda-body mt-2">
            Seluruh artikel dan kalkulator kehamilan di situs {HOSPITAL_INFO.brandName} (
            {HOSPITAL_INFO.legalEntity}) bersifat edukasi umum, bukan pengganti pemeriksaan dokter.
            Nomor kontak pendaftaran hanya digunakan oleh tim Admission resmi untuk konfirmasi jadwal.
          </p>
        </section>
      </div>
    </div>
  );
}
