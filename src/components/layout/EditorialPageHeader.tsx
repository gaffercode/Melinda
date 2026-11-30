import type React from "react";
import { Breadcrumb, type EasyBreadcrumbItem } from "@/components/easyui";

export type EditorialCrumb = EasyBreadcrumbItem;

export function EditorialPageHeader({
  crumbs,
  eyebrow,
  title,
  description,
  aside,
}: {
  crumbs: readonly EditorialCrumb[];
  eyebrow?: string;
  title: string;
  description?: string;
  aside?: React.ReactNode;
}) {
  return (
    <header className="relative bg-gradient-to-b from-[#f4fafa] via-[#fbfefe] to-white pt-6 pb-8 sm:pt-9 sm:pb-10">
      <div className="siloam-container relative z-10">
        <Breadcrumb items={crumbs} />

        <div className="mt-5 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            {eyebrow ? <p className="melinda-eyebrow">{eyebrow}</p> : null}
            <h1 className="melinda-h1 mt-2">{title}</h1>
            {description ? <p className="melinda-lead mt-3">{description}</p> : null}
          </div>

          {aside ? <div className="shrink-0">{aside}</div> : null}
        </div>
      </div>

      <div className="siloam-container mt-7 sm:mt-9">
        <div aria-hidden="true" className="melinda-editorial-rule" />
      </div>
    </header>
  );
}
