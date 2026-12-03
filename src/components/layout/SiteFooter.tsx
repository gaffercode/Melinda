"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import { MagneticButton, Stepper } from "@/components/easyui";
import { HOSPITAL_INFO, NICU_BED_COUNT, buildWhatsAppUrl } from "@/data/hospitals";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const REFERRAL_STEPS = [
  {
    step: "01",
    title: "Isi Form 1 Halaman",
    description: "Data pengirim dan kondisi singkat tanpa login.",
  },
  {
    step: "02",
    title: "Tim Medis Bersiap",
    description: "IGD, Kamar Bersalin, OK ERACS, dan NICU bersiap lebih awal.",
  },
  {
    step: "03",
    title: "Serah Terima Cepat",
    description: "Pasien tiba langsung ditangani sesuai prioritas medis.",
  },
] as const;

export function SiteFooter() {
  const [expandedSeo, setExpandedSeo] = useState(false);
  const curtainFooterRef = useRef<HTMLElement | null>(null);
  const referralRef = useRef<HTMLElement | null>(null);

  // Belooussoff desktop curtain-reveal footer: activates on desktop (>= 1024px) for the
  // deep teal <footer> band (~375px), lifting #mySiloamFooter + SEO strip cleanly above it.
  useEffect(() => {
    const footerEl = curtainFooterRef.current;
    if (!footerEl) return;

    const root = document.documentElement;
    const syncCurtain = () => {
      const wide = window.matchMedia("(min-width: 1024px)").matches;
      const allowMotion = window.matchMedia("(prefers-reduced-motion: no-preference)").matches;
      const h = Math.round(footerEl.getBoundingClientRect().height);
      const fits = h > 0 && h <= window.innerHeight * 0.8;

      if (wide && allowMotion && fits) {
        root.style.setProperty("--site-footer-height", `${h}px`);
        root.dataset.footerCurtain = "active";
      } else {
        delete root.dataset.footerCurtain;
        root.style.removeProperty("--site-footer-height");
      }
      ScrollTrigger.refresh();
    };

    syncCurtain();
    const observer = new ResizeObserver(syncCurtain);
    observer.observe(footerEl);
    window.addEventListener("resize", syncCurtain, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", syncCurtain);
      delete root.dataset.footerCurtain;
      root.style.removeProperty("--site-footer-height");
    };
  }, []);

  useGSAP(
    () => {
      const section = referralRef.current;
      if (!section) return;

      const motion = gsap.matchMedia();
      motion.add("(prefers-reduced-motion: no-preference)", () => {
        const rule = section.querySelector<HTMLElement>("[data-referral-rule]");
        if (rule) {
          gsap.fromTo(
            rule,
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 0.75,
              ease: "power2.out",
              transformOrigin: "left center",
              scrollTrigger: { trigger: section, start: "top 88%", once: true },
            },
          );
        }

        const steps = gsap.utils.toArray<HTMLElement>("ol > li", section);
        if (steps.length > 0) {
          gsap.from(steps, {
            opacity: 0,
            y: 14,
            duration: 0.55,
            stagger: 0.1,
            ease: "power3.out",
            clearProps: "transform,opacity,visibility",
            scrollTrigger: { trigger: section, start: "top 88%", once: true },
          });
        }
      });

      return () => motion.revert();
    },
    { scope: referralRef },
  );
  const waAdmissionUrl = buildWhatsAppUrl(
    "Halo Admission RSIA Melinda DHAI Kediri, saya ingin menanyakan jadwal poliklinik dan layanan RSIA Melinda.",
  );
  const waFastReferralUrl = buildWhatsAppUrl(
    "Halo Tim Siaga IGD & Rujukan Cepat RSIA Melinda DHAI Kediri, kami ingin mengonfirmasi rujukan pasien.",
  );

  return (
    <div id="footer" className="bg-white">
      <div data-footer-upper className="bg-white">
      {/* 1. PROGRAM RUJUKAN CEPAT — ARCHITECTURAL DISPATCH CARD (#mySiloamFooter) */}
      <section ref={referralRef} id="mySiloamFooter" className="border-t border-[#e2e8f0] bg-[#f7fafb] py-12">
        <div className="siloam-container">
          <div className="relative overflow-hidden border border-[#e2e8f0] bg-white p-6 sm:p-8 lg:p-9">
            <div
              data-referral-rule
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left will-change-transform"
              style={{
                background: "linear-gradient(90deg, #067577 0%, #078d8f 60%, #f97316 100%)",
              }}
            />

            <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-3.5">
                  <img
                    src="/media/brand/logo-rujukan-cepat.png"
                    alt="Logo Rujukan Cepat RSIA Melinda DHAI"
                    decoding="async"
                    className="h-12 w-auto object-contain sm:h-14"
                  />
                  <span className="hidden h-9 w-px bg-[#dceaea] sm:inline-block" />
                  <div>
                    <p className="melinda-eyebrow text-[var(--text-accent)]">
                      1 Halaman · Tanpa Login
                    </p>
                    <p className="melinda-caption mt-0.5">
                      Untuk Bidan, Puskesmas, Klinik Mitra &amp; Keluarga
                    </p>
                  </div>
                </div>

                <h2 className="melinda-h2 mt-4">
                  Koordinasi rujukan ibu, bayi &amp; pasien darurat lebih cepat
                </h2>
                <p className="melinda-body mt-2">
                  Kirim info singkat sebelum berangkat agar tim IGD 24 Jam, Kamar Bersalin, Kamar Operasi ERACS, dan NICU menyiapkan ruang lebih awal.
                </p>

                {/* EasyUI Stepper */}
                <Stepper steps={REFERRAL_STEPS} activeStep={0} className="mt-5" />
              </div>

              <div className="border border-[#dcebed] bg-[#f7fbfb] p-5 sm:p-6 lg:col-span-5">
                <div className="flex items-center justify-between gap-2 border-b border-[#dfeeee] pb-3.5">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-[#4bb43a]" />
                    <span className="text-[12.5px] font-[500] text-[#067577]">
                      Penerimaan Rujukan 24 Jam
                    </span>
                  </div>
                  <span className="border border-[#dcebed] bg-white px-2 py-0.5 text-[11px] font-[500] text-[#067577]">
                    IGD {HOSPITAL_INFO.admissionPhone}
                  </span>
                </div>

                <p className="melinda-caption mt-3.5">
                  Melayani rujukan darurat ibu hamil, bayi/NICU, anak, penyakit dalam, dan poli spesialis (Umum, BPJS &amp; Asuransi).
                </p>

                <div className="mt-4">
                  <MagneticButton
                    href="/rujukan-cepat"
                    className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[var(--text-accent)] px-5 text-[13px] font-[520] text-white transition hover:bg-[var(--accent-hover)]"
                  >
                    <span>Buka Form Rujukan Cepat</span>
                    <ArrowRight className="h-4 w-4" />
                  </MagneticButton>
                </div>

                <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <a
                    href={waFastReferralUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex h-10 items-center justify-center rounded-lg border border-[#cde3e5] bg-white px-3 text-[12.5px] font-[500] text-[#067577] transition hover:border-[#078d8f] hover:bg-[#eef7f7]"
                  >
                    WA Siaga Rujukan
                  </a>

                  <a
                    href={HOSPITAL_INFO.admissionTelHref}
                    className="inline-flex h-10 items-center justify-center rounded-lg border border-[#cde3e5] bg-white px-3 text-[12.5px] font-[500] text-[#067577] transition hover:border-[#078d8f] hover:bg-[#eef7f7]"
                  >
                    Telp IGD 24 Jam
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. INSTITUTIONAL SEO PARAGRAPH */}
      <div className="border-t border-[#eaebed] bg-white">
        <div className="siloam-container py-6 text-[12.5px] leading-[1.65] text-[var(--text-muted)]">
          <p>
            RSIA Melinda DHAI Kediri di bawah PT. Adianda Melinda Putri Iskandar melayani kesehatan ibu dan anak sejak 6 Juni 2001 di Jl. Balowerti II No. 59, Kota Kediri, Jawa Timur. Terakreditasi LARS dan dipimpin oleh dr. Ferdi Iskandar, S.H., M.Kn, kami mendampingi setiap keluarga dengan layanan ramah dan standar keselamatan medis yang jelas.
          </p>
          {expandedSeo ? (
            <p className="mt-3">
              Didukung {HOSPITAL_INFO.bedSummary.totalBeds} tempat tidur rawat inap (VIP Tulip &amp; Rafflesia, Kelas 1–3 standar KRIS BPJS, {HOSPITAL_INFO.bedSummary.babyBoxes} Box Bayi, dan {NICU_BED_COUNT} Bed NICU), 8 depo farmasi, serta IGD dan Ambulance 24 jam (0354-691016), kami menyediakan layanan kandungan &amp; USG 4D, persalinan normal dan SC ERACS, poli anak &amp; imunisasi IDAI, penyakit dalam, konseling laktasi, tes M-NIPT, menu Dapur Sehat Jawa, foto bayi baru lahir, serta antar obat Hay Melinda.
            </p>
          ) : null}
          <button
            type="button"
            onClick={() => setExpandedSeo(!expandedSeo)}
            className="mt-2 text-[12px] font-[520] text-[#067577] hover:underline"
          >
            {expandedSeo ? "Tutup Ringkasan" : "Lihat Lebih Banyak"}
          </button>
        </div>
      </div>

      </div>

      {/* 3. FOOTER COLUMNS (#078d8f + Melinda Red-Orange signature seam) */}
      <footer ref={curtainFooterRef} data-curtain-footer className="bg-[var(--primary-ink)] text-white">
        <div
          aria-hidden="true"
          className="h-[3px] w-full bg-gradient-to-r from-[#ce3e0b] via-[#f97316] to-[#ff7229]"
        />
        <div className="siloam-container py-12">
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-5">
            <div>
              <h2 className="text-[13.5px] font-[540] text-white">Tentang RSIA Melinda</h2>
              <span aria-hidden="true" className="mt-1.5 block h-[2px] w-6 bg-[#f97316]" />
              <ul className="mt-4 space-y-1.5 text-[12.5px] font-[390] text-white/95">
                <li><Link href="/tentang-kami" className="inline-block py-1 hover:underline">Profil &amp; Visi Misi</Link></li>
                <li><Link href="/tentang-kami#sejarah" className="inline-block py-1 hover:underline">Sejarah Sejak 2001</Link></li>
                <li><Link href="/tentang-kami#manajemen" className="inline-block py-1 hover:underline">Direksi &amp; Komite Medik</Link></li>
                <li><Link href="/rumah-sakit" className="inline-block py-1 hover:underline">Fasilitas &amp; Kamar VIP–KRIS</Link></li>
                <li><Link href="/mcu/paket/melinda-voyage-outreach" className="inline-block py-1 hover:underline">Melinda Voyage</Link></li>
              </ul>
            </div>

            <div>
              <h2 className="text-[13.5px] font-[540] text-white">Untuk Pasien &amp; Ibu</h2>
              <span aria-hidden="true" className="mt-1.5 block h-[2px] w-6 bg-[#f97316]" />
              <ul className="mt-4 space-y-1.5 text-[12.5px] font-[390] text-white/95">
                <li><Link href="/cari-dokter" className="inline-block py-1 hover:underline">Jadwal 11 Dokter</Link></li>
                <li><Link href="/nest" className="inline-block py-1 hover:underline">Persalinan Nyaman &amp; ERACS</Link></li>
                <li><Link href="/pusat-unggulan" className="inline-block py-1 hover:underline">Pusat Layanan Unggulan</Link></li>
                <li><Link href="/daftar-online" className="inline-block py-1 hover:underline">Antar Obat Hay Melinda</Link></li>
                <li><Link href="/faqs" className="inline-block py-1 hover:underline">Pertanyaan Umum (FAQ)</Link></li>
              </ul>
            </div>

            <div>
              <h2 className="text-[13.5px] font-[540] text-white">Penjaminan &amp; Program</h2>
              <span aria-hidden="true" className="mt-1.5 block h-[2px] w-6 bg-[#f97316]" />
              <ul className="mt-4 space-y-1.5 text-[12.5px] font-[390] text-white/95">
                <li><Link href="/bpjs" className="inline-block py-1 hover:underline">BPJS Kesehatan &amp; KRIS</Link></li>
                <li><Link href="/bpjs" className="inline-block py-1 hover:underline">Mitra Asuransi AdMedika</Link></li>
                <li><Link href="/mcu/paket/skrining-genetik-m-nipt-hpv" className="inline-block py-1 hover:underline">Skrining M-NIPT &amp; HPV DNA</Link></li>
                <li><Link href="/mcu/paket/baby-newborn-photography" className="inline-block py-1 hover:underline">Baby Newborn Photography</Link></li>
                <li><Link href="/mcu/paket/dapur-sehat-jawa" className="inline-block py-1 hover:underline">Dapur Sehat Jawa</Link></li>
              </ul>
            </div>

            <div>
              <h2 className="text-[13.5px] font-[540] text-white">Edukasi &amp; Jejaring</h2>
              <span aria-hidden="true" className="mt-1.5 block h-[2px] w-6 bg-[#f97316]" />
              <ul className="mt-4 space-y-1.5 text-[12.5px] font-[390] text-white/95">
                <li><Link href="/mcu/paket/pelatihan-usg-klinis" className="inline-block py-1 hover:underline">Pelatihan USG Dokter &amp; Bidan</Link></li>
                <li><Link href="/berita" className="inline-block py-1 hover:underline">Berita &amp; Edukasi</Link></li>
                <li><Link href="/tentang-kami#sambutan" className="inline-block py-1 hover:underline">Sambutan Direktur Utama</Link></li>
                <li><Link href="/hubungi-kami" className="inline-block py-1 hover:underline">Kontak IGD &amp; Admission</Link></li>
                <li><Link href="/kebijakan-privasi" className="inline-block py-1 hover:underline">Kebijakan Privasi</Link></li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h2 className="text-[13.5px] font-[540] text-white">Hubungi RSIA Melinda DHAI</h2>
              <span aria-hidden="true" className="mt-1.5 block h-[2px] w-6 bg-[#f97316]" />
              <p className="mt-3 text-[12.5px] font-[390] leading-[1.6] text-white/95">
                {HOSPITAL_INFO.address}
              </p>
              <p className="mt-2 text-[12.5px] font-[540] text-[#fff2e2]">
                IGD 24 Jam: {HOSPITAL_INFO.admissionPhone}
              </p>
              <p className="mt-0.5 text-[12.5px] font-[480] text-white">
                WA: {HOSPITAL_INFO.whatsappDisplay}
              </p>
              <p className="mt-0.5 text-[12.5px] font-[440] text-white/95">
                Email:{" "}
                <a href={`mailto:${HOSPITAL_INFO.email}`} className="underline decoration-white/40 underline-offset-2 hover:text-white">
                  {HOSPITAL_INFO.email}
                </a>
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[12px] font-[460] text-white/90">
                <a
                  href={waAdmissionUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="hover:text-white hover:underline"
                >
                  WhatsApp
                </a>
                <a
                  href={HOSPITAL_INFO.instagramUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="hover:text-white hover:underline"
                >
                  Instagram
                </a>
                <a
                  href={HOSPITAL_INFO.mapsQueryUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="hover:text-white hover:underline"
                >
                  Google Maps
                </a>
              </div>
            </div>
          </div>

          {/* 3b. REGULATORY & COMPLIANCE STRIP */}
          <div className="mt-8 border-t border-white/15 pt-5">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between lg:gap-8">
              <div className="space-y-2">
                <p className="text-[11px] font-[560] uppercase tracking-[0.1em] text-[#fff2e2]">
                  Legalitas &amp; Kepatuhan Regulasi
                </p>
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11.5px] font-[430] leading-[1.5] text-white/90">
                  <span>
                    Kode RS Kemenkes:{" "}
                    <strong className="font-[540] text-white">{HOSPITAL_INFO.kemenkesCode}</strong>
                  </span>
                  <span aria-hidden="true" className="text-white/40">·</span>
                  <span>
                    SATUSEHAT ID:{" "}
                    <strong className="font-[540] text-white">{HOSPITAL_INFO.satusehatId}</strong>
                  </span>
                  <span aria-hidden="true" className="text-white/40">·</span>
                  <span>{HOSPITAL_INFO.accreditation}</span>
                  <span aria-hidden="true" className="text-white/40">·</span>
                  <span>{HOSPITAL_INFO.skMenkumham}</span>
                </div>
                <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-[500] leading-[1.4] text-white/95">
                  <span className="mr-1 font-[430] text-white/85">Regulasi:</span>
                  <span className="rounded border border-white/20 bg-white/10 px-2 py-0.5">
                    UU No. 17/2023 tentang Kesehatan
                  </span>
                  <span className="rounded border border-white/20 bg-white/10 px-2 py-0.5">
                    UU No. 27/2022 (UU PDP)
                  </span>
                  <span className="rounded border border-white/20 bg-white/10 px-2 py-0.5">
                    Permenkes No. 24/2022 (RME)
                  </span>
                  <span className="rounded border border-white/20 bg-white/10 px-2 py-0.5">
                    Standar KRIS BPJS Kesehatan
                  </span>
                </div>
              </div>
              <p className="max-w-md text-[11.5px] font-[410] leading-[1.55] text-white/85 lg:text-right">
                Informasi kesehatan pada situs ini bersifat edukatif dan tidak menggantikan konsultasi, diagnosis, atau penanganan medis langsung oleh dokter.
              </p>
            </div>
          </div>
        </div>

        {/* 4. BOTTOM COPYRIGHT BAR */}
        <div className="bg-[var(--primary-dark)]">
          <div className="siloam-container flex flex-col items-center justify-between gap-2 py-4 text-[12px] text-white/90 sm:flex-row">
            <div className="space-y-0.5 text-center sm:text-left">
              <p>© Hak Cipta 2026, {HOSPITAL_INFO.legalEntity} — {HOSPITAL_INFO.brandName}.</p>
              <p lang="en" className="text-[11.5px] font-[430] leading-[1.45] text-white/85">
                Architected &amp; Designed by{" "}
                <span className="font-[540] text-[#fff2e2]">dr. Ferdi Iskandar</span>
                {" — "}
                <span className="font-[500] text-white/95">Sentra Artificial Intelligence</span>
              </p>
            </div>
            <div className="flex items-center gap-4 font-[500] sm:mr-44">
              <Link href="/faqs" className="inline-flex min-h-[28px] items-center px-2 py-1.5 hover:underline">
                Syarat &amp; Ketentuan
              </Link>
              <span aria-hidden="true" className="text-white/50">|</span>
              <Link href="/kebijakan-privasi" className="inline-flex min-h-[28px] items-center px-2 py-1.5 hover:underline">
                Kebijakan Privasi
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
