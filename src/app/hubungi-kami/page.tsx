import { ArrowUpRight } from "lucide-react";
import { SmoothAccordion, SpotlightCard } from "@/components/easyui";
import { HOSPITAL_FAQS } from "@/data/articles";
import { HOSPITAL_INFO, buildWhatsAppUrl } from "@/data/hospitals";
import { EditorialPageHeader } from "@/components/layout/EditorialPageHeader";
import { CopyButton } from "@/components/easeui/CopyButton";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildContactPageSchema } from "@/lib/schema";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  path: "/hubungi-kami",
  title: "Alamat, WhatsApp & IGD 24 Jam | RSIA Melinda Kediri",
  description:
    "Cari alamat RSIA Melinda DHAI di Jl. Balowerti II No. 59, Kota Kediri. Hubungi IGD 24 jam di 0354-691016 atau WhatsApp pendaftaran.",
});

export default function HubungiKamiPage() {
  const waUrl = buildWhatsAppUrl(
    "Halo Admission RSIA Melinda DHAI Kediri, saya ingin menanyakan informasi layanan.",
  );

  const faqItems = HOSPITAL_FAQS.map((faq, idx) => ({
    id: `contact-faq-${idx + 1}`,
    question: faq.q,
    answer: faq.a,
  }));

  return (
    <div className="min-h-screen bg-white pb-20 sm:pb-24">
      <JsonLd data={buildContactPageSchema()} />
      <EditorialPageHeader
        crumbs={[{ label: "Beranda", href: "/" }, { label: "Hubungi Kami" }]}
        eyebrow="Kontak Resmi & IGD 24 Jam"
        title={`Hubungi ${HOSPITAL_INFO.brandName}`}
        description={`RSIA Melinda berada di ${HOSPITAL_INFO.address}. Untuk kondisi gawat darurat, hubungi IGD 24 jam. Untuk jadwal, pendaftaran, dan asuransi, hubungi WhatsApp resmi rumah sakit.`}
      />

      <div className="siloam-container mt-6 space-y-16">
        <section className="grid grid-cols-1 border-t border-l border-[#e2e8f0] md:grid-cols-3">
          <SpotlightCard className="border-r border-b border-[#e2e8f0] bg-white">
            <a
              href={HOSPITAL_INFO.admissionTelHref}
              className="group block h-full p-6 transition-colors hover:bg-[#fffaf7]"
            >
              <p className="melinda-eyebrow text-[var(--text-accent)]">Telepon IGD &amp; Ambulans 24 Jam</p>
              <p className="mt-3 text-[24px] font-[460] tracking-[-0.02em] text-[#0f172a] transition-colors group-hover:text-[var(--text-accent)]">
                {HOSPITAL_INFO.admissionPhone}
              </p>
              <p className="melinda-caption mt-2">
                Hubungi petugas IGD untuk bantuan darurat atau koordinasi ambulans.
              </p>
            </a>
          </SpotlightCard>

          <SpotlightCard className="border-r border-b border-[#e2e8f0] bg-white">
            <a
              href={waUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="group block h-full p-6 transition-colors hover:bg-[#f7fbfb]"
            >
              <p className="melinda-eyebrow">WhatsApp Pendaftaran</p>
              <p className="mt-3 inline-flex items-center gap-1.5 text-[21px] font-[460] tracking-[-0.02em] text-[#0f172a] transition-colors group-hover:text-[#067577]">
                <span>{HOSPITAL_INFO.whatsappDisplay}</span>
                <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)]" strokeWidth={1.6} />
              </p>
              <p className="melinda-caption mt-2">
                Tanyakan jadwal dokter, alur pendaftaran, manfaat polis, atau pengantaran obat Hay Melinda.
              </p>
            </a>
          </SpotlightCard>

          <SpotlightCard className="border-r border-b border-[#e2e8f0] bg-white">
            <address className="not-italic">
              <a
                href={HOSPITAL_INFO.mapsQueryUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="group block p-6 pb-4 transition-colors hover:bg-[#f7fbfb]"
              >
                <p className="melinda-eyebrow">Alamat &amp; Email Resmi</p>
                <p className="mt-3 inline-flex items-center gap-1.5 text-[18px] font-[480] leading-[1.35] text-[#0f172a] transition-colors group-hover:text-[#067577]">
                  <span>Jl. Balowerti II No. 59, Kota Kediri</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--text-muted)]" strokeWidth={1.6} />
                </p>
                <p className="melinda-caption mt-2">
                  Jawa Timur 64121 · IG {HOSPITAL_INFO.instagramHandle} · TikTok{" "}
                  {HOSPITAL_INFO.tiktokHandle}
                </p>
              </a>
              <div className="flex flex-wrap items-center justify-between gap-3 px-6 pb-5">
                <a
                  href={`mailto:${HOSPITAL_INFO.email}`}
                  className="text-[13px] font-[500] text-[#067577] underline-offset-4 hover:underline"
                >
                  {HOSPITAL_INFO.email}
                </a>
                <CopyButton value={HOSPITAL_INFO.address} />
              </div>
            </address>
          </SpotlightCard>
        </section>

        <section>
          <p className="melinda-eyebrow">Informasi Pasien</p>
          <h2 className="melinda-h2 mt-1.5">Pertanyaan yang Sering Diajukan</h2>

          <div className="mt-6">
            <SmoothAccordion items={faqItems} defaultOpenId="contact-faq-1" />
          </div>
        </section>
      </div>
    </div>
  );
}
