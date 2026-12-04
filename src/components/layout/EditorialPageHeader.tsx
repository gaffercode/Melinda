import type React from "react";
import { Breadcrumb, type EasyBreadcrumbItem } from "@/components/easyui";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildBreadcrumbSchema } from "@/lib/schema";
import type { ChapterName } from "@/webgl/chapters";

export type EditorialCrumb = EasyBreadcrumbItem;

export function EditorialPageHeader({
  crumbs,
  eyebrow,
  title,
  description,
  descriptionVariant = "lead",
  aside,
  whiteBackground = false,
  stageChapter,
}: {
  crumbs: readonly EditorialCrumb[];
  eyebrow?: string;
  title: string;
  description?: string;
  descriptionVariant?: "lead" | "body";
  aside?: React.ReactNode;
  whiteBackground?: boolean;
  /** Makes the header a transparent window onto the WebGL stage at this chapter. */
  stageChapter?: ChapterName;
}) {
  const surface = stageChapter
    ? "bg-transparent"
    : whiteBackground
      ? "bg-white"
      : "bg-gradient-to-b from-[#f4fafa] via-[#fbfefe] to-white";
  return (
    <header data-stage-chapter={stageChapter} data-stage-window={stageChapter ? "" : undefined} className={`relative pt-6 pb-8 sm:pt-9 sm:pb-10 ${surface}`}>
      <JsonLd data={buildBreadcrumbSchema(crumbs)} />
      <div className="siloam-container relative z-10">
        <Breadcrumb items={crumbs} />

        <div className="mt-5 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            {eyebrow ? <p className="melinda-eyebrow">{eyebrow}</p> : null}
            <h1 className="melinda-h1 mt-2">{title}</h1>
            {description ? (
              <p className={`mt-3 ${descriptionVariant === "body" ? "melinda-body" : "melinda-lead"}`}>
                {description}
              </p>
            ) : null}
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
