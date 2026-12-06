import type { MetadataRoute } from "next";
import { HEALTH_ARTICLES } from "@/data/articles";
import { CENTERS_OF_EXCELLENCE } from "@/data/coe";
import { DOCTORS } from "@/data/doctors";
import { HOSPITAL_BRANCHES, HOSPITAL_INFO } from "@/data/hospitals";
import { MCU_PACKAGES } from "@/data/mcu";
import { getClinicalGuideByCoeSlug, getClinicalGuideByMcuSlug } from "@/data/unit-guides";
import { getNewsOrLocal } from "@/lib/news";
import { SITE_LAST_REVIEWED_ISO } from "@/lib/schema";

export const revalidate = 300;

const STATIC_PATHS = [
  "",
  "/berita",
  "/bpjs",
  "/cari-dokter",
  "/daftar-online",
  "/faqs",
  "/hubungi-kami",
  "/kebijakan-privasi",
  "/mcu",
  "/nest",
  "/pusat-unggulan",
  "/rujukan-cepat",
  "/rumah-sakit",
  "/tentang-kami",
] as const;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const news = await getNewsOrLocal();
  const siteLastMod = new Date(SITE_LAST_REVIEWED_ISO);

  const staticEntries: MetadataRoute.Sitemap = [
    ...STATIC_PATHS,
    ...DOCTORS.map((item) => `/dokter/${item.slug}`),
    ...HOSPITAL_BRANCHES.map((item) => `/rumah-sakit/${item.slug}`),
  ].map((path) => ({
    url: `${HOSPITAL_INFO.websiteUrl}${path}`,
    lastModified: siteLastMod,
  }));

  const maxIsoDate = (guideIso?: string) =>
    new Date(guideIso && guideIso > SITE_LAST_REVIEWED_ISO ? guideIso : SITE_LAST_REVIEWED_ISO);

  const coeEntries: MetadataRoute.Sitemap = CENTERS_OF_EXCELLENCE.filter(
    (item) => item.slug !== "ibu-dan-anak",
  ).map((item) => ({
    url: `${HOSPITAL_INFO.websiteUrl}/pusat-unggulan/${item.slug}`,
    lastModified: maxIsoDate(getClinicalGuideByCoeSlug(item.slug)?.lastReviewedIso),
  }));

  const mcuEntries: MetadataRoute.Sitemap = MCU_PACKAGES.map((item) => ({
    url: `${HOSPITAL_INFO.websiteUrl}/mcu/paket/${item.slug}`,
    lastModified: maxIsoDate(getClinicalGuideByMcuSlug(item.slug)?.lastReviewedIso),
  }));

  const newsEntries: MetadataRoute.Sitemap = news.map((item) => ({
    url: `${HOSPITAL_INFO.websiteUrl}/berita/${item.slug}`,
    lastModified: new Date(item.publishedAtIso ?? SITE_LAST_REVIEWED_ISO),
  }));

  const articleEntries: MetadataRoute.Sitemap = HEALTH_ARTICLES.map((item) => ({
    url: `${HOSPITAL_INFO.websiteUrl}/jurnal-kesehatan/${item.slug}`,
    lastModified: new Date(item.lastReviewedIso),
  }));

  return [...staticEntries, ...coeEntries, ...mcuEntries, ...newsEntries, ...articleEntries];
}
