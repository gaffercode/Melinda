import { DOCTORS, type DoctorRecord } from "@/data/doctors";
import { HOSPITAL_INFO, NICU_BED_COUNT } from "@/data/hospitals";
import type { MelindaNewsItem } from "@/data/news";
import { buildAbsoluteUrl, DEFAULT_OG_IMAGE } from "@/lib/seo";

export const SITE_LAST_REVIEWED_ISO = "2026-12-06";
const ORG_ID = `${HOSPITAL_INFO.websiteUrl}/#organization`;
const WEBSITE_ID = `${HOSPITAL_INFO.websiteUrl}/#website`;
const DIRECTOR_ID = `${HOSPITAL_INFO.websiteUrl}/tentang-kami#director`;
const DIRECTOR_PROFILE_URL = `${HOSPITAL_INFO.websiteUrl}/tentang-kami#sambutan`;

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

function normalizePersonKey(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

function resolveEditorialEntity(
  rawName: string,
  defaultRole?: string,
): Record<string, unknown> {
  const trimmed = rawName.trim();
  const normalized = normalizePersonKey(trimmed);

  // Organizational groups (e.g., "Tim Klinis RSIA Melinda") must be typed as Organization, not Person.
  if (/\b(tim|komite|rsia|instalasi|unit)\b/i.test(trimmed) && !/^dr\.?\s/i.test(trimmed)) {
    return {
      "@type": "Organization",
      name: trimmed,
      url: HOSPITAL_INFO.websiteUrl,
      parentOrganization: { "@id": ORG_ID },
    };
  }

  if (
    normalized === normalizePersonKey(HOSPITAL_INFO.director.name) ||
    normalized.includes("ferdi iskandar")
  ) {
    return {
      "@type": "Person",
      "@id": DIRECTOR_ID,
      name: HOSPITAL_INFO.director.name,
      jobTitle: defaultRole ?? HOSPITAL_INFO.director.role,
      url: DIRECTOR_PROFILE_URL,
      sameAs: [HOSPITAL_INFO.director.website],
      worksFor: { "@id": ORG_ID },
    };
  }

  const matchedDoctor = DOCTORS.find((doc) => {
    const docNorm = normalizePersonKey(doc.name);
    return docNorm === normalized || normalized.includes(docNorm) || docNorm.includes(normalized);
  });

  if (matchedDoctor) {
    const docUrl = buildAbsoluteUrl(`/dokter/${matchedDoctor.slug}`);
    const fragment = matchedDoctor.poli === "Laktasi" ? "person" : "physician";
    return {
      "@type": "Person",
      "@id": `${docUrl}#${fragment}`,
      name: matchedDoctor.name,
      jobTitle:
        matchedDoctor.poli === "Laktasi" ? matchedDoctor.subSpecialty : matchedDoctor.specialty,
      url: docUrl,
      worksFor: { "@id": ORG_ID },
    };
  }

  return {
    "@type": "Person",
    name: trimmed,
    ...(defaultRole ? { jobTitle: defaultRole } : {}),
    worksFor: { "@id": ORG_ID },
  };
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
        disambiguatingDescription:
          `RSIA Melinda DHAI Kediri (melinda.co.id) adalah Rumah Sakit Ibu dan Anak independen di Jl. Balowerti II No. 59, Kota Kediri, Jawa Timur yang berdiri sejak 6 Juni 2001 di bawah ${HOSPITAL_INFO.legalEntity} (Kode RS Kemenkes ${HOSPITAL_INFO.kemenkesCode}); bukan bagian dari jaringan rumah sakit bernama serupa di Bandung atau kota lain.`,
        url: HOSPITAL_INFO.websiteUrl,
        logo: {
          "@type": "ImageObject",
          url: buildAbsoluteUrl("/media/brand/logo-melinda.webp"),
          width: 512,
          height: 522,
        },
        image: buildAbsoluteUrl(DEFAULT_OG_IMAGE),
        foundingDate: "2001-06-06",
        telephone: "+62-354-691016",
        email: HOSPITAL_INFO.email,
        identifier: [
          {
            "@type": "PropertyValue",
            name: "Kode Rumah Sakit Kemenkes RI",
            value: HOSPITAL_INFO.kemenkesCode,
          },
          {
            "@type": "PropertyValue",
            name: "ID Fasilitas SATUSEHAT",
            value: HOSPITAL_INFO.satusehatId,
          },
        ],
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
        areaServed: [
          { "@type": "City", name: "Kota Kediri" },
          { "@type": "AdministrativeArea", name: "Kabupaten Kediri" },
          { "@type": "AdministrativeArea", name: "Kediri Raya" },
          { "@type": "State", name: "Jawa Timur" },
        ],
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
        availableService: [
          { "@type": "MedicalProcedure", name: "Persalinan Normal 24 Jam & Operasi Caesar SC ERACS" },
          { "@type": "DiagnosticProcedure", name: "Pemeriksaan Kehamilan & USG 2D/3D/4D" },
          { "@type": "MedicalTherapy", name: "NICU 24 Jam & Perawatan Bayi Baru Lahir" },
          { "@type": "DiagnosticProcedure", name: "Tes Skrining Genetik M-NIPT & HPV DNA" },
          { "@type": "MedicalTherapy", name: "Klinik Konseling Laktasi & Dapur Sehat Jawa" },
          { "@type": "DiagnosticProcedure", name: "Melinda PrimeCare Medical Check-Up & Poli Penyakit Dalam" },
          { "@type": "MedicalTherapy", name: "Imunisasi Anak IDAI & Vaksinasi Ibu Hamil" },
        ],
        knowsAbout: [
          "Persalinan Normal 24 Jam",
          "Operasi Caesar Metode SC ERACS",
          "Pemeriksaan Kehamilan dan USG 4D Kediri",
          "NICU 24 Jam dan Perawatan Bayi Baru Lahir",
          "Klinik Konseling Laktasi",
          "Penyakit Dalam dan Medical Check-Up",
          "Imunisasi Anak IDAI dan Vaksinasi Ibu Hamil",
          "Skrining Genetik M-NIPT dan HPV DNA",
          "BPJS Kesehatan dan Asuransi Mitra AdMedika",
          "Rumah Sakit Ibu dan Anak Kediri",
        ],
        employee: { "@id": DIRECTOR_ID },
        sameAs: [
          HOSPITAL_INFO.instagramUrl,
          HOSPITAL_INFO.tiktokUrl,
          HOSPITAL_INFO.staffPortalUrl,
        ],
      },
      {
        "@type": "Person",
        "@id": DIRECTOR_ID,
        name: HOSPITAL_INFO.director.name,
        jobTitle: HOSPITAL_INFO.director.role,
        url: DIRECTOR_PROFILE_URL,
        image: buildAbsoluteUrl(HOSPITAL_INFO.director.photo),
        email: HOSPITAL_INFO.director.email,
        sameAs: [HOSPITAL_INFO.director.website],
        worksFor: { "@id": ORG_ID },
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: HOSPITAL_INFO.websiteUrl,
        name: HOSPITAL_INFO.brandName,
        alternateName: ["RSIA Melinda Kediri", "melinda.co.id"],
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
    headline: opts.name,
    description: opts.description,
    inLanguage: "id-ID",
    medicalAudience: "https://schema.org/Patient",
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
    node.author = resolveEditorialEntity(opts.authorName);
  }

  if (opts.reviewedByName) {
    const reviewerNames = opts.reviewedByName
      .split(/\s*&\s*/)
      .map((name) => name.trim())
      .filter(Boolean);
    const resolved = reviewerNames.map((name) =>
      resolveEditorialEntity(name, opts.reviewedByRole ?? "Tim Medis RSIA Melinda DHAI Kediri"),
    );
    node.reviewedBy = resolved.length > 1 ? resolved : resolved[0];
  }

  if (opts.citations && opts.citations.length > 0) {
    node.citation = [...opts.citations];
  }

  return node;
}

export function buildAboutPageSchema(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    url: buildAbsoluteUrl("/tentang-kami"),
    name: `Tentang ${HOSPITAL_INFO.brandName}`,
    description:
      `Sejarah, tata kelola, visi-misi, dan sambutan Direktur Utama ${HOSPITAL_INFO.brandName} (${HOSPITAL_INFO.legalEntity}) di Kota Kediri sejak ${HOSPITAL_INFO.foundedDateDisplay}.`,
    inLanguage: "id-ID",
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: { "@id": ORG_ID },
  };
}

export function buildContactPageSchema(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    url: buildAbsoluteUrl("/hubungi-kami"),
    name: `Hubungi ${HOSPITAL_INFO.brandName}`,
    description:
      `Alamat resmi (${HOSPITAL_INFO.address}), IGD 24 Jam (${HOSPITAL_INFO.admissionPhone}), WhatsApp Pendaftaran (${HOSPITAL_INFO.whatsappDisplay}), dan email ${HOSPITAL_INFO.email}.`,
    inLanguage: "id-ID",
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: { "@id": ORG_ID },
  };
}

export function buildItemListSchema(opts: {
  path: string;
  name: string;
  items: readonly { name: string; path: string }[];
}): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    url: buildAbsoluteUrl(opts.path),
    name: opts.name,
    numberOfItems: opts.items.length,
    itemListElement: opts.items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      url: buildAbsoluteUrl(item.path),
    })),
  };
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
      "@id": ORG_ID,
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
