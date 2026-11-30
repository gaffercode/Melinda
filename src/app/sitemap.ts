import type { MetadataRoute } from "next";
import { HEALTH_ARTICLES } from "@/data/articles";
import { CENTERS_OF_EXCELLENCE } from "@/data/coe";
import { DOCTORS } from "@/data/doctors";
import { HOSPITAL_BRANCHES, HOSPITAL_INFO } from "@/data/hospitals";
import { MCU_PACKAGES } from "@/data/mcu";
import { getNewsOrLocal } from "@/lib/news";

export const revalidate = 300;

const STATIC_PATHS = [
  "", "/berita", "/bpjs", "/cari-dokter", "/cerita-pasien", "/faqs", "/hubungi-kami",
  "/informasi-siloam/artikel", "/jadwal-dokter", "/mcu", "/mysiloam", "/nest", "/pusat-unggulan",
  "/rujukan-cepat", "/rumah-sakit", "/tentang-kami",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const news = await getNewsOrLocal();
  const paths = [
    ...STATIC_PATHS,
    ...DOCTORS.map((item) => `/dokter/${item.slug}`),
    ...CENTERS_OF_EXCELLENCE.map((item) => `/pusat-unggulan/${item.slug}`),
    ...MCU_PACKAGES.map((item) => `/mcu/paket/${item.slug}`),
    ...HOSPITAL_BRANCHES.map((item) => `/rumah-sakit/${item.slug}`),
    ...HEALTH_ARTICLES.map((item) => `/informasi-siloam/artikel/${item.slug}`),
    ...news.map((item) => `/berita/${item.slug}`),
  ];
  return paths.map((path) => ({ url: `${HOSPITAL_INFO.websiteUrl}${path}` }));
}
