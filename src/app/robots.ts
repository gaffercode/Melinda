import type { MetadataRoute } from "next";
import { HOSPITAL_INFO } from "@/data/hospitals";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${HOSPITAL_INFO.websiteUrl}/sitemap.xml`,
  };
}
