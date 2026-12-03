import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { Breadcrumb } from "@/components/easyui";
import {
  DOCTORS,
  SCHEDULE_DISCLAIMER,
  getDoctorBySlug,
  getDoctorWhatsAppBookingUrl,
} from "@/data/doctors";
import { DoctorBookTrigger } from "@/components/hospital/DoctorBookTrigger";
import { DoctorCard } from "@/components/hospital/DoctorCard";
import { PoliSilhouette, getPoliMeta } from "@/components/hospital/PoliSilhouette";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildBreadcrumbSchema, buildPhysicianSchema } from "@/lib/schema";
import { buildPageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return DOCTORS.map((doc) => ({ slug: doc.slug }));
}

export async function generateMetadata({ params }: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const doctor = getDoctorBySlug((await params).slug);
  if (!doctor) return {};
  const desc =
    doctor.biography.length > 158
      ? `${doctor.biography.slice(0, 155).trimEnd()}...`
      : doctor.biography;
  return buildPageMetadata({
    path: `/dokter/${doctor.slug}`,
    title: `${doctor.name} | RSIA Melinda`,
    description: desc,
    image: doctor.photo,
    imageAlt: `${doctor.name} - ${doctor.specialty} RSIA Melinda DHAI Kediri`,
  });
}

export default async function DoctorDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const doctor = getDoctorBySlug(slug);
  if (!doctor) notFound();

  const relatedDoctors = DOCTORS.filter(
    (d) => (d.coeSlug === doctor.coeSlug || d.poli === doctor.poli) && d.slug !== doctor.slug,
  ).slice(0, 3);

  const poliMeta = getPoliMeta(doctor.poli);
  const statusDot =
    doctor.poli === "IGD"
      ? "bg-[#f97316]"
      : doctor.verificationStatus === "kb_verified"
        ? "bg-[#059669]"
        : doctor.verificationStatus === "sk_verified"
          ? "bg-[#078d8f]"
          : "bg-[#d97706]";

  return (
    <div className="min-h-screen bg-white pb-20 sm:pb-24">
      <JsonLd
        data={buildBreadcrumbSchema([
          { label: "Beranda", href: "/" },
          { label: "Jadwal Dokter", href: "/cari-dokter" },
          { label: doctor.name },
        ])}
      />
      <JsonLd data={buildPhysicianSchema(doctor)} />
      <header className="relative overflow-hidden bg-gradient-to-b from-[#f4fafa] via-[#fbfefe] to-white pt-6 pb-8 sm:pt-9 sm:pb-10">
        <div className="siloam-container relative z-10">
          <Breadcrumb
            items={[
              { label: "Beranda", href: "/" },
              { label: "Jadwal Dokter", href: "/cari-dokter" },
              { label: doctor.name },
            ]}
          />

          <div className="relative mt-6 flex flex-col gap-6 sm:flex-row sm:items-start">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-4 right-0 hidden h-40 w-40 opacity-[0.12] lg:block"
              style={{ color: poliMeta.strokeHex }}
            >
              <PoliSilhouette poli={doctor.poli} variant="watermark" className="h-full w-full" />
            </div>

            {doctor.photo ? (
              <div className="h-32 w-26 shrink-0 overflow-hidden rounded-2xl bg-[#eef7f7] sm:h-36 sm:w-28">
                <img
                  src={doctor.photo}
                  alt={doctor.name}
                  decoding="async"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            ) : null}

            <div className="min-w-0 flex-1 lg:pr-44">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="melinda-eyebrow">{doctor.specialty}</span>
                <span aria-hidden="true" className="text-[#c5dbe0]">·</span>
                <span className="melinda-meta inline-flex items-center gap-1.5 text-[#526075]">
                  <span className={`h-1.5 w-1.5 rounded-full ${statusDot}`} />
                  {doctor.verificationBadge}
                </span>
              </div>

              <h1 className="melinda-h1 mt-2.5">{doctor.name}</h1>
              <p className="melinda-lead mt-1.5">{doctor.subSpecialty}</p>

              <p className="melinda-caption mt-3">
                {doctor.primaryHospitalName}
                {doctor.roleTitle ? ` · ${doctor.roleTitle}` : ""} · Bahasa:{" "}
                {doctor.languages.join(", ")}
              </p>
            </div>
          </div>
        </div>

        <div className="siloam-container mt-8">
          <div aria-hidden="true" className="melinda-editorial-rule" />
        </div>
      </header>

      <div className="siloam-container mt-4 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="space-y-10 lg:col-span-8">
          <section>
            <p className="melinda-eyebrow">Profil Dokter</p>
            <p className="melinda-lead mt-3">{doctor.biography}</p>
          </section>

          <section className="grid grid-cols-1 gap-8 border-t border-[#e5f1f2] pt-8 md:grid-cols-2">
            <div>
              <h2 className="melinda-h3">Fokus Layanan</h2>
              <ul className="melinda-body mt-4 space-y-2.5">
                {doctor.clinicalFocus.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-[9px] h-[3px] w-2 shrink-0 rounded-full bg-[#078d8f]/70" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="melinda-h3">Pendidikan &amp; Peran</h2>
              <ul className="melinda-body mt-4 space-y-2.5">
                {doctor.education.map((edu) => (
                  <li key={edu} className="flex items-start gap-2.5">
                    <span className="mt-[9px] h-[3px] w-2 shrink-0 rounded-full bg-[#f97316]/70" />
                    <span>{edu}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="border-t border-[#e5f1f2] pt-8">
            <p className="melinda-eyebrow">Jam Layanan</p>
            <h2 className="melinda-h2 mt-1.5">Jadwal Praktik</h2>
            <p className="melinda-body mt-1.5">{doctor.scheduleSummary}</p>

            <div className="mt-5 overflow-x-auto">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-[#e2e8f0] text-[11px] font-[520] tracking-[0.06em] text-[var(--text-muted)] uppercase">
                    <th className="py-3 pr-4">Hari</th>
                    <th className="px-4 py-3">Jam Layanan</th>
                    <th className="px-4 py-3">Unit</th>
                    <th className="py-3 pl-4 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#edf4f5] text-[13.5px]">
                  {doctor.schedules.map((slot) => (
                    <tr key={`${slot.day}-${slot.hours}`}>
                      <td className="py-3.5 pr-4 font-[500] text-[#0f172a]">{slot.day}</td>
                      <td className="px-4 py-3.5 text-[#525c73]">{slot.hours}</td>
                      <td className="px-4 py-3.5">
                        <Link
                          href={`/rumah-sakit/${slot.hospitalSlug}`}
                          className="font-[480] text-[#067577] hover:underline"
                        >
                          {slot.hospitalName}
                        </Link>
                      </td>
                      <td className="py-3.5 pl-4 text-right text-[12.5px] text-[#64748b]">
                        {slot.statusLabel}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="melinda-meta mt-5 leading-[1.6]">{SCHEDULE_DISCLAIMER}</p>
          </section>
        </div>

        <aside className="lg:col-span-4">
          <div className="sticky top-40 border-t border-[#078d8f] bg-[#f9fdfd] p-6">
            <p className="melinda-eyebrow">Pendaftaran &amp; Konfirmasi</p>
            <h2 className="melinda-h3 mt-1.5">Buat Janji Konsultasi</h2>

            <div className="mt-5 border-y border-[#e2efef] py-4">
              <p className="melinda-meta">Metode Pembayaran</p>
              <p className="mt-1 text-[15px] font-[520] text-[#0f172a]">
                {doctor.consultationFeeDisplay}
              </p>
              <p className="melinda-caption mt-1.5">
                Menerima pasien umum, asuransi rekanan AdMedika, dan peserta BPJS Kesehatan sesuai alur rujukan.
              </p>
            </div>

            <div className="mt-5 space-y-2.5">
              <DoctorBookTrigger
                doctorSlug={doctor.slug}
                hospitalSlug={doctor.primaryHospitalSlug}
                label="Isi Pendaftaran Online"
                className="siloam-btn-gold inline-flex h-11 w-full items-center justify-center gap-2 px-5 text-[13px]"
              />
              <a
                href={getDoctorWhatsAppBookingUrl(doctor)}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex h-10.5 w-full items-center justify-center gap-2 rounded-lg border border-[#cde2e4] bg-white px-4 text-[12.5px] font-[500] text-[#067577] transition-colors hover:border-[#078d8f]"
              >
                <span>Konfirmasi via WA Admission</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[var(--text-muted)]" strokeWidth={1.6} />
              </a>
            </div>

            <p className="melinda-meta mt-5 leading-[1.6]">
              WA Admission +62 811-3650-101 · Tersedia antar obat Hay Melinda ke rumah.
            </p>
          </div>
        </aside>
      </div>

      {relatedDoctors.length > 0 ? (
        <div className="siloam-container mt-16">
          <div aria-hidden="true" className="melinda-editorial-rule mb-6" />
          <h2 className="melinda-h2">Dokter Terkait</h2>
          <div className="mt-6 grid grid-cols-1 gap-x-8 gap-y-8 md:grid-cols-3">
            {relatedDoctors.map((doc) => (
              <DoctorCard key={doc.slug} doctor={doc} />
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
