"use client";

import Link from "next/link";
import { MorphingIcon } from "@/components/easyui";
import { HOSPITAL_INFO } from "@/data/hospitals";
import { PortalDialog } from "@/components/layout/PortalDialog";

export function DirectorWelcomeModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  return (
    <PortalDialog open={open} titleId="patient-story-title" onClose={onClose} wide>
      <div className="max-h-[90vh] max-w-xl overflow-y-auto rounded-xl bg-white p-6 shadow-2xl sm:p-8">
        <div className="flex items-start justify-between border-b border-[#e5f1f2] pb-4">
          <div>
            <p className="melinda-eyebrow">Sambutan Direktur Utama</p>
            <h3 id="patient-story-title" className="melinda-h3 mt-1">{HOSPITAL_INFO.director.name}</h3>
          </div>
          <button
            type="button"
            aria-label="Tutup"
            onClick={onClose}
            className="rounded-lg p-1.5 text-[#64748b] hover:bg-[#eef7f7]"
          >
            <MorphingIcon active={true} from="menu" to="close" className="h-4 w-4" />
          </button>
        </div>
        <div className="melinda-body mt-4 space-y-3">
          {HOSPITAL_INFO.director.welcomeParagraphs.map((paragraph, idx) => (
            <p key={paragraph} className={idx === 0 ? "font-[520] text-[#067577]" : undefined}>
              {paragraph}
            </p>
          ))}
          <p className="font-[520] text-[#0f172a]">{HOSPITAL_INFO.director.welcomeClosing}</p>
        </div>
        <div className="mt-5 flex items-end justify-between gap-4 border-t border-[#e5f1f2] pt-4">
          <div>
            <p className="melinda-body font-[500]">{HOSPITAL_INFO.director.welcomeSignoff}</p>
            <img
              src={HOSPITAL_INFO.director.signature}
              alt={`Tanda tangan ${HOSPITAL_INFO.director.name}`}
              width={271}
              height={150}
              loading="lazy"
              decoding="async"
              className="mt-1.5 h-10 w-auto object-contain opacity-85"
            />
            <p className="mt-1 text-[12.5px] font-[520] text-[#067577]">
              {HOSPITAL_INFO.director.name}
            </p>
            <p className="melinda-meta">{HOSPITAL_INFO.director.welcomeSignatureTitle}</p>
          </div>
          <Link
            href="/tentang-kami#sambutan"
            onClick={onClose}
            className="siloam-btn-primary shrink-0 px-4 py-2 text-[12.5px]"
          >
            Profil &amp; Manajemen
          </Link>
        </div>
      </div>
    </PortalDialog>
  );
}
