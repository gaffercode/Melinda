"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AnimatedTabs, ExpandableSearch, SpotlightCard } from "@/components/easyui";
import {
  HOSPITAL_BRANCHES,
  HOSPITAL_GALLERY_MEDIA,
  HOSPITAL_INFO,
  INPATIENT_ROOM_CLASSES,
  type RegionFilter,
} from "@/data/hospitals";

// Visible room-tier wording where it differs from the data label in HOSPITAL_INFO.bedSummary.breakdown.
const ROOM_TIER_LABELS: Readonly<Record<string, string>> = {
  "Kelas 3 (KRIS)": "Kelas 3 standar KRIS BPJS",
  "NICU Intensif": "NICU",
};

const REGIONS: readonly RegionFilter[] = [
  "Semua",
  "Rumah Sakit Utama",
  "Gawat Darurat & NICU",
  "Poliklinik & Diagnostik",
  "Rawat Inap & Persalinan",
];

export function HospitalDirectoryClient({
  initialRegion = "Semua",
  initialQuery = "",
}: {
  initialRegion?: RegionFilter;
  initialQuery?: string;
}) {
  const [region, setRegion] = useState<RegionFilter>(initialRegion);
  const [query, setQuery] = useState(initialQuery);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const wilayah = params.get("wilayah");
    const q = params.get("q");
    if (wilayah && REGIONS.includes(wilayah as RegionFilter)) {
      setRegion(wilayah as RegionFilter);
    }
    if (q) setQuery(q);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return HOSPITAL_BRANCHES.filter((h) => {
      if (region !== "Semua" && h.region !== region) return false;
      if (q) {
        const hay = `${h.name} ${h.city} ${h.address} ${h.summary}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [region, query]);

  return (
    <div>
      <AnimatedTabs
        variant="underline"
        renderContent={false}
        ariaLabel="Filter unit layanan dan fasilitas"
        activeTab={region}
        onChange={(id) => setRegion(id as RegionFilter)}
        tabs={REGIONS.map((r) => ({ id: r, label: r }))}
      />

      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <ExpandableSearch
          value={query}
          onChange={setQuery}
          placeholder="Cari unit layanan atau fasilitas..."
          ariaLabel="Cari unit fasilitas RSIA Melinda DHAI"
          className="w-full sm:max-w-xs"
        />
        <p className="melinda-caption">
          Menampilkan <span className="font-[520] text-[#067577]">{filtered.length}</span> Unit
          Pelayanan
        </p>
      </div>

      {/* Facility Units */}
      <div className="mt-8 grid grid-cols-1 gap-x-10 gap-y-12 md:grid-cols-2">
        {filtered.map((hosp, idx) => (
          <SpotlightCard key={hosp.slug} className="border-t border-[#ddeceb] pt-5">
            <article className="group relative flex h-full flex-col justify-between">
              <div>
                <Link
                  href={`/rumah-sakit/${hosp.slug}`}
                  className="block overflow-hidden rounded-xl bg-[#eef7f7]"
                >
                  <img
                    src={hosp.image}
                    alt={hosp.name}
                    width={1200}
                    height={750}
                    loading={idx === 0 ? "eager" : "lazy"}
                    fetchPriority={idx === 0 ? "high" : undefined}
                    decoding="async"
                    className="aspect-[16/10] w-full object-cover"
                  />
                </Link>

                <div className="mt-4">
                  <p className="melinda-eyebrow">
                    {hosp.accreditation}
                    {hosp.bpjsAccepted ? " · Melayani BPJS" : ""}
                  </p>
                  <h2 className="melinda-h3 mt-1.5">
                    <Link
                      href={`/rumah-sakit/${hosp.slug}`}
                      className="transition-colors group-hover:text-[#067577]"
                    >
                      {hosp.name}
                    </Link>
                  </h2>
                  <p className="melinda-meta mt-1">{hosp.address}</p>
                  <p className="melinda-body mt-3">{hosp.summary}</p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#edf4f5] pt-4 text-[12.5px]">
                <span className="text-[#64748b]">
                  IGD <span className="font-[520] text-[var(--text-accent)]">{hosp.emergencyPhone}</span> ·{" "}
                  {hosp.bedsCount} Unit/Bed
                </span>
                <div className="flex items-center gap-5">
                  <Link
                    href={`/cari-dokter?rs=${hosp.slug}`}
                    className="font-[460] text-[#64748b] transition-colors hover:text-[#067577]"
                  >
                    Dokter Terkait
                  </Link>
                  <Link
                    href={`/rumah-sakit/${hosp.slug}`}
                    className="inline-flex items-center gap-1 font-[520] text-[#067577] transition-colors hover:text-[var(--text-accent)]"
                  >
                    <span>Detail &amp; Kamar</span>
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.65} />
                  </Link>
                </div>
              </div>
            </article>
          </SpotlightCard>
        ))}
      </div>

      {/* Inpatient Room Tiers */}
      <section className="mt-16 sm:mt-20">
        <div aria-hidden="true" className="melinda-editorial-rule mb-6" />
        <div className="max-w-2xl">
          <p className="melinda-eyebrow">
            Ruang Rawat Inap · {HOSPITAL_INFO.bedSummary.totalBeds} Tempat Tidur
          </p>
          <h2 className="melinda-h2 mt-1.5">Pilihan Kelas Kamar Rawat Inap (VIP – KRIS)</h2>
          <p className="melinda-body mt-2">
            Tersedia kamar{" "}
            {HOSPITAL_INFO.bedSummary.breakdown
              .map((row) => `${ROOM_TIER_LABELS[row.label] ?? row.label} (${row.beds} Bed)`)
              .join(", ")}
            , dan {HOSPITAL_INFO.bedSummary.babyBoxes} Box Bayi.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {INPATIENT_ROOM_CLASSES.map((room) => (
            <SpotlightCard key={room.id} className="border-t border-[#ddeceb] pt-4">
              <article className="group">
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
                <div className="mt-3.5">
                  <div className="flex items-baseline justify-between gap-2 text-[11px]">
                    <span className="font-[520] tracking-[0.04em] text-[#067577] uppercase">
                      {room.sizeSqm}
                    </span>
                    <span className="font-[500] text-[#0f172a]">{room.pricePerNight}</span>
                  </div>
                  <h3 className="melinda-h3 mt-1.5">{room.name}</h3>
                  <p className="melinda-caption mt-1">{room.tagline}</p>
                  <ul className="mt-3 space-y-1.5 border-t border-[#edf4f5] pt-3 text-[12px] text-[#525c73]">
                    {room.highlights.slice(0, 3).map((hl) => (
                      <li key={hl} className="flex items-start gap-2">
                        <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-[#078d8f]/70" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </SpotlightCard>
          ))}
        </div>
      </section>

      {/* Authentic Facility Gallery */}
      <section className="mt-16 sm:mt-20">
        <div aria-hidden="true" className="melinda-editorial-rule mb-6" />
        <p className="melinda-eyebrow">Lingkungan Rumah Sakit</p>
        <h2 className="melinda-h2 mt-1.5">Galeri Fasilitas RSIA Melinda DHAI Kediri</h2>

        <div className="mt-7 grid grid-cols-1 gap-x-7 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {HOSPITAL_GALLERY_MEDIA.map((img) => (
            <figure key={img.src} className="group">
              <div className="overflow-hidden rounded-xl bg-[#eef7f7]">
                <img
                  src={img.src}
                  alt={img.alt}
                  width={1200}
                  height={750}
                  loading="lazy"
                  decoding="async"
                  style={img.objectPosition ? { objectPosition: img.objectPosition } : undefined}
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
              <figcaption className="melinda-caption mt-2.5 font-[460] text-[#0f172a]">
                {img.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </div>
  );
}
