import type { Metadata } from "next";
import { HOSPITAL_INFO } from "@/data/hospitals";

export const DEFAULT_OG_IMAGE = "/media/brand/og-melinda-v2.jpg";

export interface PageSeoOptions {
  path: string;
  title: string;
  description: string;
  canonical?: string;
  image?: string;
  imageAlt?: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  section?: string;
  robots?: Metadata["robots"];
  authors?: Metadata["authors"];
}

export function buildAbsoluteUrl(path: string): string {
  const normalized = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  return `${HOSPITAL_INFO.websiteUrl}${normalized}`;
}

export function clampMetaDescription(raw: string, maxLength = 158): string {
  const normalized = raw.replace(/\s+/g, " ").trim();
  if (normalized.length <= maxLength) return normalized;
  const slice = normalized.slice(0, maxLength - 1);
  const lastSpace = slice.lastIndexOf(" ");
  const cut = (lastSpace >= Math.floor(maxLength * 0.65) ? slice.slice(0, lastSpace) : slice)
    .replace(/[,;:\-—(\s]+$/, "");
  return `${cut}…`;
}

export function buildSeoTitle(baseTitle: string, brandSuffix = "RSIA Melinda", maxLength = 60): string {
  const clean = baseTitle.replace(/\s+/g, " ").trim();
  const hasBrand = /rsia\s+melinda/i.test(clean);
  const candidate = hasBrand ? clean : `${clean} | ${brandSuffix}`;
  if (candidate.length <= maxLength) return candidate;

  const separator = hasBrand ? "" : ` | ${brandSuffix}`;
  const budget = maxLength - separator.length;
  if (budget <= 18) return candidate;

  // Prefer shortening at em-dash / colon / separator before falling back to word boundary.
  for (const sep of [" — ", " – ", ": ", " - "]) {
    const idx = clean.indexOf(sep);
    if (idx >= 18 && idx <= budget) {
      return `${clean.slice(0, idx).trim()}${separator}`;
    }
  }

  const slice = clean.slice(0, budget - 1);
  const lastSpace = slice.lastIndexOf(" ");
  const cut = (lastSpace >= Math.floor(budget * 0.6) ? slice.slice(0, lastSpace) : slice)
    .replace(/[,;:\-—(\s]+$/, "");
  return `${cut}…${separator}`;
}

export function buildPageMetadata(opts: PageSeoOptions): Metadata {
  const canonicalPath = opts.canonical ?? opts.path;
  const canonicalUrl = buildAbsoluteUrl(canonicalPath);
  const description = clampMetaDescription(opts.description);
  const rawImagePath = opts.image ?? DEFAULT_OG_IMAGE;
  // WhatsApp and legacy social scrapers reliably render JPEG/PNG previews, whereas WebP og:image is often dropped.
  const imagePath = rawImagePath.toLowerCase().endsWith(".webp") ? DEFAULT_OG_IMAGE : rawImagePath;
  const imageUrl = imagePath.startsWith("http") ? imagePath : buildAbsoluteUrl(imagePath);
  const imageAlt = opts.imageAlt ?? opts.title;
  const ogType = opts.type ?? "website";
  const authorUrls = (Array.isArray(opts.authors) ? opts.authors : opts.authors ? [opts.authors] : [])
    .map((a) => (typeof a.url === "string" ? a.url : a.url?.toString()))
    .filter((u): u is string => Boolean(u && /^https?:\/\//i.test(u)));

  return {
    title: opts.title,
    description,
    alternates: {
      canonical: canonicalPath,
    },
    robots: opts.robots,
    authors: opts.authors,
    openGraph: {
      type: ogType,
      locale: "id_ID",
      siteName: HOSPITAL_INFO.brandName,
      url: canonicalUrl,
      title: opts.title,
      description,
      ...(ogType === "article"
        ? {
            publishedTime: opts.publishedTime,
            modifiedTime: opts.modifiedTime,
            section: opts.section,
            ...(authorUrls.length > 0 ? { authors: authorUrls } : {}),
          }
        : {}),
      images: [
        imagePath === DEFAULT_OG_IMAGE
          ? { url: imageUrl, width: 1200, height: 630, type: "image/jpeg", alt: imageAlt }
          : { url: imageUrl, alt: imageAlt },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: opts.title,
      description,
      images: [imageUrl],
    },
  };
}
