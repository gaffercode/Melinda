import Link from "next/link";
import { EditorialPageHeader } from "@/components/layout/EditorialPageHeader";
import { HOSPITAL_INFO } from "@/data/hospitals";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  path: "/kebijakan-privasi",
  title: "Kebijakan Privasi | RSIA Melinda DHAI Kediri",
  description:
    "Kebijakan privasi dan pelindungan data pribadi pengunjung situs web serta kerahasiaan rekam medis pasien RSIA Melinda DHAI Kediri sesuai UU PDP.",
});

const PRIVACY_SECTIONS = [
  {
    id: "ruang-lingkup",
    title: "1. Ruang Lingkup dan Dasar Hukum",
    paragraphs: [
      `Kebijakan Privasi ini berlaku bagi seluruh pengunjung situs resmi ${HOSPITAL_INFO.brandName} (${HOSPITAL_INFO.websiteUrl}) yang dikelola oleh ${HOSPITAL_INFO.legalEntity}.`,
      "Pengelolaan data pribadi mengacu pada Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP) serta peraturan Menteri Kesehatan Republik Indonesia mengenai kerahasiaan rekam medis.",
    ],
  },
  {
    id: "data-situs-publik",
    title: "2. Pengolahan Data pada Situs Web Publik (Zero Server PII)",
    paragraphs: [
      "Situs web publik ini dirancang sebagai portal informasi layanan rumah sakit, jadwal dokter, panduan klinis edukatif, dan bantuan akses pendaftaran. Situs ini tidak meminta pembuatan akun pasien dan tidak menyimpan data medis pribadi di basis data situs publik.",
      `Tiga alur penerusan dari peramban ke saluran WhatsApp resmi (${HOSPITAL_INFO.whatsappDisplay}) beroperasi dengan prinsip Zero Server PII dan pengendalian masing-masing: (1) formulir cadangan Rujukan Cepat di /rujukan-cepat mewajibkan prinsip data minimum berupa inisial/kode pasien tanpa nama lengkap, NIK, atau No. Rekam Medis serta konfirmasi otorisasi perujuk sebelum membuka WhatsApp; (2) fitur "Minta dihubungi" pada widget Chat dengan Melinda mewajibkan centang checkbox persetujuan eksplisit sebelum meneruskan permintaan kontak; dan (3) formulir pendaftaran poliklinik menyusun pesan secara lokal di peramban menuju WhatsApp Admission tanpa menyimpan data di server situs web publik ini.`,
      `Khusus pada kotak pertanyaan bebas di widget "Chat dengan Melinda", teks pertanyaan dikirim ke server situs dan diproses secara sementara (ephemeral, tanpa penyimpanan riwayat percakapan di basis data situs web) melalui layanan pemrosesan bahasa AI untuk membantu menjawab informasi layanan rumah sakit. Pengunjung diimbau tidak menuliskan NIK, nomor rekam medis, nomor telepon pribadi, atau data klinis pribadi; gunakan saluran WhatsApp Admission resmi (${HOSPITAL_INFO.whatsappDisplay}) atau IGD 24 Jam (${HOSPITAL_INFO.admissionPhone}) untuk kebutuhan administrasi atau darurat.`,
    ],
  },
  {
    id: "rekam-medis",
    title: "3. Kerahasiaan Rekam Medis dan Integrasi SATUSEHAT",
    paragraphs: [
      "Seluruh data pemeriksaan klinis, diagnosis, resep obat, dan rekam medis elektronik pasien dicatat dan disimpan secara terpisah pada Sistem Informasi Manajemen Rumah Sakit (SIMRS) internal RSIA Melinda DHAI Kediri yang hanya dapat diakses oleh tenaga medis dan petugas berwenang.",
      `Sesuai kewajiban nasional Kementerian Kesehatan RI, pertukaran resume medis terstandar dilakukan melalui platform SATUSEHAT Production (ID Fasilitas ${HOSPITAL_INFO.satusehatId}) dengan enkripsi dan kontrol akses resmi.`,
    ],
  },
  {
    id: "layanan-pihak-ketiga",
    title: "4. Tautan Eksternal, Analitik Agregat & Layanan Pihak Ketiga",
    paragraphs: [
      "Situs ini memuat tautan menuju layanan pihak ketiga yang relevan seperti WhatsApp, Google Maps, Portal Rujukan MelindaOS, dan akun media sosial resmi RSIA Melinda. Saat Anda berpindah ke layanan tersebut, kebijakan privasi masing-masing penyedia layanan berlaku.",
      "Untuk menjaga kecepatan akses dan meningkatkan mutu informasi layanan, situs ini dapat menggunakan pengukuran analitik agregat non-iklan (Google Analytics 4 dengan personalisasi iklan dinonaktifkan serta Vercel Web Analytics dan Speed Insights tanpa cookie iklan) guna mencatat performa halaman dan jumlah klik tombol layanan umum (IGD 24 Jam, WhatsApp Admission, Pendaftaran Online, Rujukan Cepat, dan Chat Melinda). Pengukuran tersebut tidak pernah mengirimkan nama, NIK, nomor telepon, isi formulir, maupun data klinis pasien.",
      "Kami tidak memasang pelacak iklan lintas situs dan tidak menjual atau memperdagangkan data pengunjung kepada pihak mana pun.",
    ],
  },
  {
    id: "hak-subjek-data",
    title: "5. Hak Pasien dan Kontak Pelindungan Data",
    paragraphs: [
      "Pasien dan pengunjung berhak memperoleh kejelasan mengenai tujuan pemrosesan data, meminta pembaruan informasi kontak, serta mengajukan pertanyaan atau keberatan terkait pelindungan data pribadi.",
      `Hubungi tim resmi ${HOSPITAL_INFO.brandName} melalui email ${HOSPITAL_INFO.email}, WhatsApp Pendaftaran ${HOSPITAL_INFO.whatsappDisplay}, atau langsung di ${HOSPITAL_INFO.address}. Untuk kebutuhan gawat darurat medis, hubungi IGD 24 Jam di ${HOSPITAL_INFO.admissionPhone}.`,
    ],
  },
] as const;

export default function KebijakanPrivasiPage() {
  return (
    <div className="min-h-screen bg-white pb-20 sm:pb-24">
      <EditorialPageHeader
        crumbs={[
          { label: "Beranda", href: "/" },
          { label: "Kebijakan Privasi" },
        ]}
        eyebrow="Tata Kelola & Pelindungan Data Pribadi"
        title="Kebijakan Privasi RSIA Melinda DHAI Kediri"
        description={`Komitmen ${HOSPITAL_INFO.brandName} (${HOSPITAL_INFO.legalEntity}) dalam melindungi privasi pengunjung situs web dan kerahasiaan data pasien sesuai UU No. 27 Tahun 2022 (UU PDP).`}
      />

      <div className="siloam-container mt-8 max-w-3xl space-y-10">
        <p className="melinda-meta border-b border-[#e5f1f2] pb-4">
          Terakhir diperbarui: <time dateTime="2026-12-06">6 Desember 2026</time> · Email resmi:{" "}
          <a href={`mailto:${HOSPITAL_INFO.email}`} className="text-[#067577] underline decoration-[#067577]/40 underline-offset-4 hover:text-[var(--text-accent)]">
            {HOSPITAL_INFO.email}
          </a>
        </p>

        {PRIVACY_SECTIONS.map((section) => (
          <section key={section.id} id={section.id} className="space-y-3">
            <h2 className="melinda-h2">{section.title}</h2>
            <div className="space-y-3 max-w-[65ch]">
              {section.paragraphs.map((text) => (
                <p key={text} className="melinda-body">
                  {text}
                </p>
              ))}
            </div>
          </section>
        ))}

        <div className="flex flex-wrap gap-4 border-t border-[#e5f1f2] pt-6">
          <Link
            href="/hubungi-kami"
            className="text-[14px] font-[520] text-[#067577] underline underline-offset-4 hover:text-[var(--text-accent)]"
          >
            Hubungi Kami &amp; IGD 24 Jam
          </Link>
          <Link
            href="/tentang-kami"
            className="text-[14px] font-[520] text-[#067577] underline underline-offset-4 hover:text-[var(--text-accent)]"
          >
            Tentang RSIA Melinda DHAI Kediri
          </Link>
        </div>
      </div>
    </div>
  );
}
