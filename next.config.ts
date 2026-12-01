import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    unoptimized: true,
  },
  // Paths of the previous melinda.co.id site. They stay temporary (307) until the public
  // route names are final, because a permanent redirect is cached by browsers and crawlers.
  async redirects() {
    return [
      { source: "/pendaftaran-online", destination: "/mysiloam", permanent: false },
      { source: "/promo-rsia-melinda-kediri", destination: "/mcu", permanent: false },
      { source: "/program-rsia-melinda-kediri", destination: "/mcu", permanent: false },
      { source: "/pemotretan-bayi", destination: "/mcu/paket/baby-newborn-photography", permanent: false },
      { source: "/layanan-nipt", destination: "/mcu/paket/skrining-genetik-m-nipt-hpv", permanent: false },
      { source: "/rasayana", destination: "/mcu/paket/dapur-sehat-jawa", permanent: false },
      { source: "/layanan-antar-obat", destination: "/mcu/paket/hay-melinda-antar-obat", permanent: false },
      { source: "/poli-obgyn-sabtu", destination: "/cari-dokter", permanent: false },
      { source: "/pelatihan-usg-rumah-sakit-ibu-dan-anak", destination: "/mcu/paket/pelatihan-usg-klinis", permanent: false },
      { source: "/layanan-medis", destination: "/pusat-unggulan", permanent: false },
      { source: "/dokter-spesialis-kandungan", destination: "/cari-dokter", permanent: false },
      { source: "/kamar-rawat-inap", destination: "/rumah-sakit", permanent: false },
      { source: "/manajemen-rsia-melinda", destination: "/tentang-kami", permanent: false },
      { source: "/sejarah-rumah-sakit-melinda", destination: "/tentang-kami", permanent: false },
      { source: "/tentang-rsia-melinda-kediri", destination: "/tentang-kami", permanent: false },
      { source: "/rsia-melinda-kediri", destination: "/tentang-kami", permanent: false },
      { source: "/blog-post", destination: "/informasi-siloam/artikel", permanent: false },
      { source: "/9-bulan-yang-menakjubkan", destination: "/berita?rubrik=jurnal#jurnal-kesehatan", permanent: false },
      { source: "/red-flag-pada-kehamilan", destination: "/informasi-siloam/artikel/red-flag-pada-kehamilan", permanent: false },
      { source: "/memahami-kelainan-kromosom-pada-anak", destination: "/berita?rubrik=jurnal#jurnal-kesehatan", permanent: false },
      {
        source: "/jangan-sampai-terlewat-mengapa-ibu-hamil-perlu-tahu-jadwal-pemeriksaan-dan-vaksinasi",
        destination: "/berita?rubrik=jurnal#jurnal-kesehatan",
        permanent: false,
      },
      // Articles retired from the journal; their old addresses open the journal feed.
      ...[
        "9-bulan-yang-menakjubkan",
        "memahami-kelainan-kromosom-pada-anak",
        "jadwal-pemeriksaan-anc-dan-vaksinasi-ibu-hamil",
        "mengenal-persalinan-eracs-dan-laktasi-dini",
        "ekosistem-kesehatan-ibu-anak-sentra-kediri",
      ].map((slug) => ({
        source: `/informasi-siloam/artikel/${slug}`,
        destination: "/berita?rubrik=jurnal#jurnal-kesehatan",
        permanent: false,
      })),
    ];
  },
};

export default nextConfig;
