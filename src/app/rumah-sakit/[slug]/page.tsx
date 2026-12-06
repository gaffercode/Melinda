import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  HOSPITAL_BRANCHES,
  INPATIENT_ROOM_CLASSES,
  getHospitalBySlug,
} from "@/data/hospitals";
import { DOCTORS } from "@/data/doctors";
import { DoctorCard } from "@/components/hospital/DoctorCard";
import { EditorialPageHeader } from "@/components/layout/EditorialPageHeader";
import { buildPageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return HOSPITAL_BRANCHES.map((h) => ({ slug: h.slug }));
}

export async function generateMetadata({ params }: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const hospital = getHospitalBySlug((await params).slug);
  if (!hospital) return {};
  return buildPageMetadata({
    path: `/rumah-sakit/${hospital.slug}`,
    title: `${hospital.shortName} | RSIA Melinda Kediri`,
    description: hospital.summary,
    image: hospital.image,
  });
}

export default async function HospitalDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const hospital = getHospitalBySlug(slug);
  if (!hospital) notFound();

  const directDoctors = DOCTORS.filter(
    (d) =>
      d.primaryHospitalSlug === hospital.slug ||
      d.schedules.some((s) => s.hospitalSlug === hospital.slug),
  );
  const branchDoctors = directDoctors.length > 0 ? directDoctors : DOCTORS.slice(0, 6);

  return (
    <div className="min-h-screen bg-white pb-20 sm:pb-24">
      <EditorialPageHeader
        crumbs={[
          { label: "Beranda", href: "/" },
          { label: "Profil RS & Kamar", href: "/rumah-sakit" },
          { label: hospital.name },
        ]}
        eyebrow={`${hospital.accreditation}${hospital.bpjsAccepted ? " · Melayani BPJS" : ""}`}
        title={hospital.name}
        description={hospital.summary}
      />

      <div className="siloam-container mt-4 space-y-14">
        <section className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="overflow-hidden rounded-xl bg-[#eef7f7] lg:col-span-5">
            <img
              src={hospital.image}
              alt={hospital.name}
              width={1200}
              height={825}
              decoding="async"
              className="aspect-[16/11] w-full object-cover"
            />
          </div>

          <div className="space-y-6 lg:col-span-7">
            <dl className="grid grid-cols-1 gap-x-8 gap-y-4 border-b border-[#e5f1f2] pb-6 text-[13.5px] sm:grid-cols-2">
              <div>
                <dt className="melinda-eyebrow text-[var(--text-muted)]">Alamat</dt>
                <dd className="mt-1 font-[450] text-[#0f172a]">{hospital.address}</dd>
              </div>
              <div>
                <dt className="melinda-eyebrow text-[var(--text-muted)]">Jam Operasional</dt>
                <dd className="mt-1 font-[450] text-[#0f172a]">{hospital.operatingHours}</dd>
              </div>
              <div>
                <dt className="melinda-eyebrow text-[var(--text-muted)]">IGD 24 Jam</dt>
                <dd className="mt-1 font-[520] text-[var(--text-accent)]">{hospital.emergencyPhone}</dd>
              </div>
              <div>
                <dt className="melinda-eyebrow text-[var(--text-muted)]">Admission</dt>
                <dd className="mt-1 font-[500] text-[#067577]">{hospital.generalPhone}</dd>
              </div>
            </dl>

            <div>
              <p className="melinda-eyebrow">Fasilitas Utama</p>
              <ul className="melinda-body mt-3 grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2">
                {hospital.facilities.map((fac) => (
                  <li key={fac} className="flex items-start gap-2.5">
                    <span className="mt-[9px] h-[3px] w-2 shrink-0 rounded-full bg-[#078d8f]/70" />
                    <span>{fac}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section>
          <div aria-hidden="true" className="melinda-editorial-rule mb-6" />
          <h2 className="melinda-h2">{directDoctors.length > 0 ? "Dokter dan Jadwal Praktik" : "Dokter RSIA Melinda"}</h2>
          <div className="mt-6 grid grid-cols-1 gap-x-8 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
            {branchDoctors.map((doc) => (
              <DoctorCard key={doc.slug} doctor={doc} />
            ))}
          </div>
        </section>

        <section>
          <div aria-hidden="true" className="melinda-editorial-rule mb-6" />
          <h2 className="melinda-h2">Pilihan Kamar Rawat Inap</h2>
          <div className="mt-6 grid grid-cols-1 gap-x-7 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {INPATIENT_ROOM_CLASSES.map((room) => (
              <div key={room.id} className="border-t border-[#ddeceb] pt-4">
                <div className="overflow-hidden rounded-xl bg-[#eef7f7]">
                  <img
                    src={room.photo}
                    alt={room.name}
                    width={1200}
                    height={750}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>
                <h3 className="melinda-h3 mt-3">{room.name}</h3>
                <p className="melinda-caption mt-0.5 font-[500] text-[#067577]">
                  {room.pricePerNight}
                </p>
                <p className="melinda-meta mt-1">{room.bedsLabel}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
