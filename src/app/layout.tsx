import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { HOSPITAL_INFO } from "@/data/hospitals";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildHospitalAndWebsiteGraph } from "@/lib/schema";
import { OPENING_INIT_SCRIPT } from "@/lib/opening-screen";
import { EARLY_TAP_SCRIPT } from "@/lib/early-tap";
import { DEFAULT_OG_IMAGE } from "@/lib/seo";
import { PortalProvider } from "@/components/layout/PortalProvider";
import { MotionProvider } from "@/components/layout/MotionProvider";
import { StageCanvas } from "@/components/webgl/StageCanvas";
import { MicroInteractions } from "@/components/motion/MicroInteractions";
import { TopBarAndHeader } from "@/components/layout/TopBarAndHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { FloatingAndModals } from "@/components/layout/FloatingAndModals";
import { EarlyTapReplay } from "@/components/layout/EarlyTapReplay";
import { SiteTelemetry } from "@/components/analytics/SiteTelemetry";
import { parseGaMeasurementId } from "@/lib/analytics";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(HOSPITAL_INFO.websiteUrl),
  title: "RSIA Melinda DHAI Kediri | Rumah Sakit Ibu dan Anak",
  description:
    "RSIA Melinda DHAI Kediri melayani kehamilan, persalinan, dan kesehatan anak. Cek jadwal dokter, daftar kunjungan, atau hubungi IGD 24 jam.",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/media/brand/favicon-32.png", type: "image/png", sizes: "32x32" },
      { url: "/media/brand/favicon-192.png", type: "image/png", sizes: "192x192" },
      { url: "/media/brand/favicon-512.png", type: "image/png", sizes: "512x512" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/media/brand/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/site.webmanifest",
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: HOSPITAL_INFO.brandName,
    url: HOSPITAL_INFO.websiteUrl,
    title: "RSIA Melinda DHAI Kediri | Rumah Sakit Ibu dan Anak",
    description:
      "RSIA Melinda DHAI Kediri melayani kehamilan, persalinan, dan kesehatan anak. Cek jadwal dokter, daftar kunjungan, atau hubungi IGD 24 jam.",
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "RSIA Melinda DHAI Kediri - Rumah Sakit Ibu dan Anak",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "RSIA Melinda DHAI Kediri | Rumah Sakit Ibu dan Anak",
    description:
      "RSIA Melinda DHAI Kediri melayani kehamilan, persalinan, dan kesehatan anak. Cek jadwal dokter, daftar kunjungan, atau hubungi IGD 24 jam.",
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={plusJakartaSans.variable} suppressHydrationWarning>
      <head>
        <script
          type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
          suppressHydrationWarning
          // biome-ignore lint/security/noDangerouslySetInnerHtml: static anti-FOUC flag from src/lib/opening-screen.ts
          dangerouslySetInnerHTML={{ __html: OPENING_INIT_SCRIPT }}
        />
        <script
          type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
          suppressHydrationWarning
          // biome-ignore lint/security/noDangerouslySetInnerHtml: static early-tap keeper from src/lib/early-tap.ts
          dangerouslySetInnerHTML={{ __html: EARLY_TAP_SCRIPT }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-white font-sans text-[#525c73] antialiased">
        <JsonLd data={buildHospitalAndWebsiteGraph()} />
        <PortalProvider>
          <MotionProvider />
          <StageCanvas />
          <MicroInteractions />
          {/* The shell sits on z-index 1 above the fixed WebGL stage (z-index 0). The floating
              button lives inside it so its z-40 stays below the header's z-50 drawer and menus. */}
          <div className="relative z-[1] flex min-h-screen flex-1 flex-col">
            <a className="skip-link" href="#main-content">Lewati ke konten utama</a>
            <TopBarAndHeader />
            <main id="main-content" tabIndex={-1} className="min-w-0 flex-1">{children}</main>
            <SiteFooter />
            <FloatingAndModals />
          </div>
          <EarlyTapReplay />
        </PortalProvider>
        <SiteTelemetry
          gaMeasurementId={parseGaMeasurementId(process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID)}
          enableVercelTelemetry={process.env.VERCEL === "1"}
        />
      </body>
    </html>
  );
}
