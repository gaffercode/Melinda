import type { DoctorRecord } from "@/data/doctors";
import { HOSPITAL_INFO, NICU_BED_COUNT } from "@/data/hospitals";
import type { MelindaNewsItem } from "@/data/news";
import { buildAbsoluteUrl, DEFAULT_OG_IMAGE } from "@/lib/seo";

export const SITE_LAST_REVIEWED_ISO = "2026-12-03";
const ORG_ID = `${HOSPITAL_INFO.websiteUrl}/#organization`;
const WEBSITE_ID = `${HOSPITAL_INFO.websiteUrl}/#website`;

export function serializeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

function mapPoliToMedicalSpecialty(poli: DoctorRecord["poli"]): string | string[] {
  switch (poli) {
    case "OBGYN":
      return ["https://schema.org/Obstetric", "https://schema.org/Gynecologic"];
    case "Anak":
      return "https://schema.org/Pediatric";
    case "Anestesi":
      return "https://schema.org/Anesthesia";
    case "IGD":
      return "https://schema.org/Emergency";
    default:
      return "https://schema.org/PrimaryCare";
  }
}

export function buildHospitalAndWebsiteGraph(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Hospital", "MedicalOrganization"],
        "@id": ORG_ID,
        name: HOSPITAL_INFO.brandName,
        alternateName: [HOSPITAL_INFO.shortName, "RSIA Melinda Kediri"],
        legalName: HOSPITAL_INFO.legalEntity,
        description:
          `Rumah Sakit Ibu dan Anak (RSIA) Tipe C terakreditasi LARS di Kota Kediri dengan ${HOSPITAL_INFO.bedSummary.totalBeds} tempat tidur (termasuk ${NICU_BED_COUNT} bed NICU 24 jam dan ${HOSPITAL_INFO.bedSummary.babyBoxes} box bayi), melayani kehamilan, persalinan normal 24 jam, SC ERACS, USG 4D, poli anak, laktasi, penyakit dalam, BPJS Kesehatan, dan IGD 24 jam.`,
        url: HOSPITAL_INFO.websiteUrl,
        logo: {
          "@type": "ImageObject",
          url: buildAbsoluteUrl("/media/brand/logo-melinda.webp"),
        },
        image: buildAbsoluteUrl(DEFAULT_OG_IMAGE),
        foundingDate: "2001-06-06",
        telephone: "+62-354-691016",
        email: HOSPITAL_INFO.email,
        identifier: {
          "@type": "PropertyValue",
          name: "Kode Rumah Sakit Kemenkes RI",
          value: HOSPITAL_INFO.kemenkesCode,
        },
        isAcceptingNewPatients: true,
        address: {
          "@type": "PostalAddress",
          streetAddress: "Jl. Balowerti II No. 59, Kel. Balowerti, Kec. Kota",
          addressLocality: HOSPITAL_INFO.city,
          addressRegion: HOSPITAL_INFO.province,
          postalCode: HOSPITAL_INFO.postalCode,
          addressCountry: "ID",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: HOSPITAL_INFO.geo.latitude,
          longitude: HOSPITAL_INFO.geo.longitude,
        },
        hasMap: HOSPITAL_INFO.mapsQueryUrl,
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
              "Sunday",
            ],
            opens: "00:00",
            closes: "23:59",
            description: "IGD 24 Jam, Kamar Bersalin (VK), dan NICU 24 Jam",
          },
        ],
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "emergency",
            telephone: "+62-354-691016",
            areaServed: "Kediri, Jawa Timur, ID",
            availableLanguage: ["id", "en"],
          },
          {
            "@type": "ContactPoint",
            contactType: "customer service",
            telephone: "+62-811-3650-101",
            email: HOSPITAL_INFO.email,
            url: `https://api.whatsapp.com/send?phone=${HOSPITAL_INFO.whatsappNumber}`,
            areaServed: "Kediri, Jawa Timur, ID",
            availableLanguage: ["id", "en"],
          },
        ],
        medicalSpecialty: [
          "https://schema.org/Obstetric",
          "https://schema.org/Gynecologic",
          "https://schema.org/Pediatric",
          "https://schema.org/Anesthesia",
          "https://schema.org/Emergency",
          "https://schema.org/PrimaryCare",
        ],
        knowsAbout: [
          "Persalinan Normal 24 Jam",
          "Operasi Caesar Metode SC ERACS",
          "Pemeriksaan Kehamilan dan USG 4D Kediri",
          "NICU 24 Jam dan Perawatan Bayi Baru Lahir",
          "Klinik Konseling Laktasi",
          "Skrining Genetik M-NIPT dan HPV DNA",
          "BPJS Kesehatan dan Asuransi Mitra AdMedika",
          "Rumah Sakit Ibu dan Anak Kediri",
        ],
        sameAs: [
          HOSPITAL_INFO.instagramUrl,
          HOSPITAL_INFO.tiktokUrl,
          HOSPITAL_INFO.mapsQueryUrl,
          HOSPITAL_INFO.staffPortalUrl,
        ],
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: HOSPITAL_INFO.websiteUrl,
        name: HOSPITAL_INFO.brandName,
        inLanguage: "id-ID",
        publisher: { "@id": ORG_ID },
      },
    ],
  };
}

export interface BreadcrumbSchemaItem {
  label: string;
  href?: string;
}

export function buildBreadcrumbSchema(items: readonly BreadcrumbSchemaItem[]): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => {
      const entry: Record<string, unknown> = {
        "@type": "ListItem",
        position: idx + 1,
        name: item.label,
      };
      if (item.href) {
        entry.item = item.href === "/" ? `${HOSPITAL_INFO.websiteUrl}/` : buildAbsoluteUrl(item.href);
      }
      return entry;
    }),
  };
}

export function buildPhysicianSchema(
  doctor: Pick<
    DoctorRecord,
    "slug" | "name" | "poli" | "biography" | "photo" | "specialty" | "subSpecialty" | "clinicalFocus" | "languages"
  >,
): Record<string, unknown> {
  const url = buildAbsoluteUrl(`/dokter/${doctor.slug}`);
  const image = doctor.photo ? buildAbsoluteUrl(doctor.photo) : buildAbsoluteUrl(DEFAULT_OG_IMAGE);

  // Non-MD lactation counselor must be typed as Person rather than Physician.
  if (doctor.poli === "Laktasi") {
    return {
      "@context": "https://schema.org",
      "@type": "Person",
      "@id": `${url}#person`,
      name: doctor.name,
      jobTitle: doctor.subSpecialty,
      description: doctor.biography,
      url,
      image,
      knowsAbout: doctor.clinicalFocus,
      knowsLanguage: doctor.languages,
      worksFor: { "@id": ORG_ID },
    };
  }

  return {
    "@context": "https://schema.org",
    "@type": ["Person", "Physician"],
    "@id": `${url}#physician`,
    name: doctor.name,
    jobTitle: doctor.specialty,
    description: doctor.biography,
    url,
    image,
    medicalSpecialty: mapPoliToMedicalSpecialty(doctor.poli),
    knowsAbout: doctor.clinicalFocus,
    knowsLanguage: doctor.languages,
    hospitalAffiliation: { "@id": ORG_ID },
    worksFor: { "@id": ORG_ID },
  };
}

export interface MedicalWebPageSchemaOptions {
  path: string;
  name: string;
  description: string;
  authorName?: string;
  datePublished?: string;
  dateModified?: string;
  lastReviewed?: string;
  reviewedByName?: string;
  reviewedByRole?: string;
  citations?: readonly string[];
  image?: string;
}

export function buildMedicalWebPageSchema(opts: MedicalWebPageSchemaOptions): Record<string, unknown> {
  const node: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    url: buildAbsoluteUrl(opts.path),
    name: opts.name,
    description: opts.description,
    inLanguage: "id-ID",
    isPartOf: { "@id": WEBSITE_ID },
    publisher: { "@id": ORG_ID },
    lastReviewed: opts.lastReviewed ?? SITE_LAST_REVIEWED_ISO,
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: opts.image ? buildAbsoluteUrl(opts.image) : buildAbsoluteUrl(DEFAULT_OG_IMAGE),
    },
  };

  if (opts.datePublished) {
    node.datePublished = opts.datePublished;
  }

  if (opts.dateModified) {
    node.dateModified = opts.dateModified;
  }

  if (opts.authorName) {
    node.author = {
      "@type": "Person",
      name: opts.authorName,
      worksFor: { "@id": ORG_ID },
    };
  }

  if (opts.reviewedByName) {
    const reviewerNames = opts.reviewedByName
      .split(/\s*&\s*/)
      .map((name) => name.trim())
      .filter(Boolean);
    const toReviewerNode = (name: string) => ({
      "@type": "Person",
      name,
      jobTitle: opts.reviewedByRole ?? "Tim Medis RSIA Melinda DHAI Kediri",
      worksFor: { "@id": ORG_ID },
    });
    node.reviewedBy =
      reviewerNames.length > 1
        ? reviewerNames.map(toReviewerNode)
        : toReviewerNode(reviewerNames[0] ?? opts.reviewedByName);
  }

  if (opts.citations && opts.citations.length > 0) {
    node.citation = [...opts.citations];
  }

  return node;
}

export function buildNewsArticleSchema(news: MelindaNewsItem): Record<string, unknown> {
  const imageUrl = news.image.startsWith("http") ? news.image : buildAbsoluteUrl(news.image);
  const published = news.publishedAtIso ?? "2026-11-28";
  return {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: news.title,
    description: news.excerpt,
    url: buildAbsoluteUrl(`/berita/${news.slug}`),
    image: [imageUrl],
    datePublished: published,
    dateModified: published,
    inLanguage: "id-ID",
    author: {
      "@type": "Organization",
      name: HOSPITAL_INFO.brandName,
      url: HOSPITAL_INFO.websiteUrl,
    },
    publisher: { "@id": ORG_ID },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": buildAbsoluteUrl(`/berita/${news.slug}`),
    },
  };
}
