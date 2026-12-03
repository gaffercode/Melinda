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
  robots?: Metadata["robots"];
  authors?: Metadata["authors"];
}

export function buildAbsoluteUrl(path: string): string {
  const normalized = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  return `${HOSPITAL_INFO.websiteUrl}${normalized}`;
}

export function buildPageMetadata(opts: PageSeoOptions): Metadata {
  const canonicalPath = opts.canonical ?? opts.path;
  const canonicalUrl = buildAbsoluteUrl(canonicalPath);
  const rawImagePath = opts.image ?? DEFAULT_OG_IMAGE;
  // WhatsApp and legacy social scrapers reliably render JPEG/PNG previews, whereas WebP og:image is often dropped.
  const imagePath = rawImagePath.toLowerCase().endsWith(".webp") ? DEFAULT_OG_IMAGE : rawImagePath;
  const imageUrl = imagePath.startsWith("http") ? imagePath : buildAbsoluteUrl(imagePath);
  const imageAlt = opts.imageAlt ?? opts.title;

  return {
    title: opts.title,
    description: opts.description,
    alternates: {
      canonical: canonicalPath,
    },
    robots: opts.robots,
    authors: opts.authors,
    openGraph: {
      type: opts.type ?? "website",
      locale: "id_ID",
      siteName: HOSPITAL_INFO.brandName,
      url: canonicalUrl,
      title: opts.title,
      description: opts.description,
      images: [
        imagePath === DEFAULT_OG_IMAGE
          ? { url: imageUrl, width: 1200, height: 630, type: "image/jpeg", alt: imageAlt }
          : { url: imageUrl, alt: imageAlt },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: opts.title,
      description: opts.description,
      images: [imageUrl],
    },
  };
}
