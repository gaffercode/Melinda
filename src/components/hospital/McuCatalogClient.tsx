"use client";

import { useMemo, useState } from "react";
import { AnimatedTabs, ExpandableSearch } from "@/components/easyui";
import { MCU_CATEGORIES, MCU_PACKAGES } from "@/data/mcu";
import { McuPackageCard } from "./McuPackageCard";

export function McuCatalogClient({
  initialCategory = MCU_CATEGORIES[0],
  initialQuery = "",
}: {
  initialCategory?: string;
  initialQuery?: string;
}) {
  const validCat = MCU_CATEGORIES.includes(initialCategory as (typeof MCU_CATEGORIES)[number])
    ? initialCategory
    : MCU_CATEGORIES[0];
  const [category, setCategory] = useState(validCat);
  const [query, setQuery] = useState(initialQuery);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MCU_PACKAGES.filter((pkg) => {
      if (category !== MCU_CATEGORIES[0] && pkg.category !== category) return false;
      if (q) {
        const hay = `${pkg.title} ${pkg.summary} ${pkg.includedItems.join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [category, query]);

  return (
    <div>
      <AnimatedTabs
        variant="underline"
        renderContent={false}
        ariaLabel="Kategori layanan dan paket RSIA Melinda"
        activeTab={category}
        onChange={setCategory}
        tabs={MCU_CATEGORIES.map((cat) => ({ id: cat, label: cat }))}
      />

      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <ExpandableSearch
          value={query}
          onChange={setQuery}
          placeholder="Cari ERACS, M-NIPT, MCU, vaksin..."
          ariaLabel="Cari layanan dan program RSIA Melinda DHAI"
          className="w-full sm:max-w-xs"
        />

        <p className="melinda-caption">
          Menampilkan <span className="font-[520] text-[#0b646b]">{filtered.length}</span> Program
          &amp; Layanan Kesehatan
        </p>
      </div>

      <div className="mt-7 grid grid-cols-1 gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {filtered.map((pkg) => (
          <McuPackageCard key={pkg.slug} pkg={pkg} />
        ))}
      </div>
    </div>
  );
}
