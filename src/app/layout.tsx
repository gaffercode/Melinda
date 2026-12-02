import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { HOSPITAL_INFO } from "@/data/hospitals";
import { PortalProvider } from "@/components/layout/PortalProvider";
import { SmoothScrollProvider } from "@/components/layout/SmoothScrollProvider";
import { TopBarAndHeader } from "@/components/layout/TopBarAndHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { FloatingAndModals } from "@/components/layout/FloatingAndModals";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(HOSPITAL_INFO.websiteUrl),
  title: "RSIA Melinda DHAI Kediri — Rumah Sakit Ibu & Anak Terakreditasi LARS",
  description:
    "RSIA Melinda DHAI Kediri (Jl. Balowerti II No. 59 Kota Kediri). Layanan OBGYN & USG 4D, Persalinan Nyaman SC ERACS, NICU & Anak, Laktasi, M-NIPT, Hay Melinda, dan IGD 24 Jam (0354-691016).",
  icons: {
    icon: "/media/brand/favicon-192.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={plusJakartaSans.variable}>
      <body className="min-h-screen flex flex-col bg-white font-sans text-[#525c73] antialiased">
        <PortalProvider>
          <SmoothScrollProvider />
          <a className="skip-link" href="#main-content">Lewati ke konten utama</a>
          <TopBarAndHeader />
          <main id="main-content" tabIndex={-1} className="min-w-0 flex-1">{children}</main>
          <SiteFooter />
          <FloatingAndModals />
        </PortalProvider>
      </body>
    </html>
  );
}
