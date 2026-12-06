import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    unoptimized: true,
  },
  async headers() {
    const isProd = process.env.NODE_ENV === "production";
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(self)",
          },
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              isProd
                ? "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com"
                : "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com",
              "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
              "font-src 'self' https://fonts.gstatic.com data:",
              "img-src 'self' data: blob: https:",
              "connect-src 'self' https://melindaos.app https://places.googleapis.com https://www.google-analytics.com https://region1.google-analytics.com https://analytics.google.com https://www.googletagmanager.com https://vitals.vercel-insights.com",
              "object-src 'none'",
              "frame-ancestors 'self'",
              "base-uri 'self'",
              "form-action 'self' https://api.whatsapp.com https://melindaos.app",
            ].join("; "),
          },
        ],
      },
      {
        source: "/media/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=604800, stale-while-revalidate=2592000",
          },
        ],
      },
    ];
  },
  // Paths of the previous melinda.co.id site. Permanent (308) since the cutover to Vercel on
  // 2026-12-01: the public route names are final.
  async redirects() {
    return [
      { source: "/pendaftaran-online", destination: "/daftar-online", permanent: true },
      { source: "/promo-rsia-melinda-kediri", destination: "/mcu", permanent: true },
      { source: "/program-rsia-melinda-kediri", destination: "/mcu", permanent: true },
      { source: "/pemotretan-bayi", destination: "/mcu/paket/baby-newborn-photography", permanent: true },
      { source: "/layanan-nipt", destination: "/mcu/paket/skrining-genetik-m-nipt-hpv", permanent: true },
      { source: "/rasayana", destination: "/mcu/paket/dapur-sehat-jawa", permanent: true },
      { source: "/layanan-antar-obat", destination: "/mcu/paket/hay-melinda-antar-obat", permanent: true },
      { source: "/poli-obgyn-sabtu", destination: "/cari-dokter", permanent: true },
      { source: "/pelatihan-usg-rumah-sakit-ibu-dan-anak", destination: "/mcu/paket/pelatihan-usg-klinis", permanent: true },
      { source: "/layanan-medis", destination: "/pusat-unggulan", permanent: true },
      { source: "/dokter-spesialis-kandungan", destination: "/cari-dokter", permanent: true },
      { source: "/kamar-rawat-inap", destination: "/rumah-sakit", permanent: true },
      { source: "/manajemen-rsia-melinda", destination: "/tentang-kami", permanent: true },
      { source: "/sejarah-rumah-sakit-melinda", destination: "/tentang-kami", permanent: true },
      { source: "/tentang-rsia-melinda-kediri", destination: "/tentang-kami", permanent: true },
      { source: "/rsia-melinda-kediri", destination: "/tentang-kami", permanent: true },
      { source: "/blog-post", destination: "/berita?rubrik=jurnal#jurnal-kesehatan", permanent: true },
      { source: "/9-bulan-yang-menakjubkan", destination: "/berita?rubrik=jurnal#jurnal-kesehatan", permanent: true },
      { source: "/red-flag-pada-kehamilan", destination: "/jurnal-kesehatan/red-flag-pada-kehamilan", permanent: true },
      { source: "/memahami-kelainan-kromosom-pada-anak", destination: "/berita?rubrik=jurnal#jurnal-kesehatan", permanent: true },
      {
        source: "/jangan-sampai-terlewat-mengapa-ibu-hamil-perlu-tahu-jadwal-pemeriksaan-dan-vaksinasi",
        destination: "/berita?rubrik=jurnal#jurnal-kesehatan",
        permanent: true,
      },
      // Articles retired from the journal; their old addresses open the journal feed.
      ...[
        "9-bulan-yang-menakjubkan",
        "memahami-kelainan-kromosom-pada-anak",
        "jadwal-pemeriksaan-anc-dan-vaksinasi-ibu-hamil",
        "mengenal-persalinan-eracs-dan-laktasi-dini",
        "ekosistem-kesehatan-ibu-anak-sentra-kediri",
      ].map((slug) => ({
        source: `/jurnal-kesehatan/${slug}`,
        destination: "/berita?rubrik=jurnal#jurnal-kesehatan",
        permanent: true,
      })),
    ];
  },
};

export default nextConfig;
