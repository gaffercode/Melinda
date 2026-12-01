"use client";

import { useId, useLayoutEffect, useMemo, useRef, useState } from "react";
import { ORG_CHART, type OrgChartNode } from "@/data/hospitals";
import styles from "./OrgChart.module.css";
import { buildParentMap, measureLinks, type OrgLink, reportingPath } from "./orgChartLinks";
import { useHookLine, useOrgChartReveal } from "./useOrgChartReveal";

interface BranchProps {
  node: OrgChartNode;
  level: number;
  parentId?: string;
  path: ReadonlySet<string>;
  activeId: string | null;
  selectedId: string | null;
  onPreview: (id: string | null) => void;
  onSelect: (id: string) => void;
}

/** One box and, below it, the list of boxes that report to it. */
function OrgBranch({ node, level, parentId, path, activeId, selectedId, onPreview, onSelect }: BranchProps) {
  const children = node.children ?? [];
  // Column weight of a Wadir branch in the desktop tree: one share per division below it.
  // Ignored where the list is not a flex row (the stacked mobile tree).
  const span = Math.max(1, children.length);

  return (
    <li
      className={styles.item}
      data-org-item={node.id}
      data-parent={parentId}
      data-level={level}
      data-on-path={path.has(node.id) || undefined}
      data-active={activeId === node.id || undefined}
      style={level === 1 ? { flexGrow: span } : undefined}
    >
      <button
        type="button"
        className={styles.node}
        data-org-node={node.id}
        aria-pressed={selectedId === node.id}
        onClick={() => onSelect(node.id)}
        onPointerEnter={(event) => event.pointerType === "mouse" && onPreview(node.id)}
        onPointerLeave={(event) => event.pointerType === "mouse" && onPreview(null)}
        onFocus={() => onPreview(node.id)}
        onBlur={() => onPreview(null)}
      >
        <span className={styles.title}>{node.title}</span>
        <span className={styles.holder}>{node.holder}</span>
      </button>
      {children.length > 0 ? (
        <ul className={styles.children}>
          {children.map((child) => (
            <OrgBranch
              key={child.id}
              node={child}
              level={level + 1}
              parentId={node.id}
              path={path}
              activeId={activeId}
              selectedId={selectedId}
              onPreview={onPreview}
              onSelect={onSelect}
            />
          ))}
        </ul>
      ) : null}
    </li>
  );
}

/**
 * Organisational chart of RSIA Melinda DHAI Kediri.
 *
 * The boxes are a nested list, so the hierarchy reads correctly without CSS or JavaScript. The
 * connectors are an SVG overlay measured from the rendered boxes. Hovering or focusing a box
 * previews its reporting line; clicking or tapping pins it. The line is also written out as text.
 */
export function OrgChart({
  root = ORG_CHART,
  caption = "Struktur organisasi RSIA Melinda DHAI Kediri",
}: {
  root?: OrgChartNode;
  caption?: string;
}) {
  const chartRef = useRef<HTMLDivElement>(null);
  const maskId = `org-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const [links, setLinks] = useState<OrgLink[]>([]);
  const [previewId, setPreviewId] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const parents = useMemo(() => buildParentMap(root), [root]);
  const titles = useMemo(() => {
    const map = new Map<string, string>();
    const visit = (node: OrgChartNode) => {
      map.set(node.id, node.title);
      node.children?.forEach(visit);
    };
    visit(root);
    return map;
  }, [root]);

  const activeId = previewId ?? selectedId;
  const pathIds = reportingPath(activeId, parents);
  const path = new Set(pathIds);

  // Re-measure the connectors whenever the chart changes size (breakpoints, font load, wrapping).
  useLayoutEffect(() => {
    const chart = chartRef.current;
    if (!chart) return;
    const update = () => setLinks(measureLinks(chart));
    update();
    const observer = new ResizeObserver(update);
    observer.observe(chart);
    return () => observer.disconnect();
  }, []);

  useOrgChartReveal(chartRef, links.length > 0);

  // The reporting line from the Director down to the active box, as connectors in top-down order.
  const activeLinks = links.filter((link) => path.has(link.id));
  useHookLine(
    chartRef,
    activeLinks.map((link) => link.id),
  );

  const describedLine =
    pathIds.length > 0
      ? `Garis laporan: ${pathIds.map((id) => titles.get(id)).join(" → ")}`
      : "Arahkan kursor atau ketuk salah satu kotak untuk melihat garis laporannya.";

  return (
    <figure className={styles.figure} aria-labelledby={`${maskId}-title`}>
      <figcaption id={`${maskId}-title`} className="melinda-caption">
        {caption}
      </figcaption>
      <div ref={chartRef} className={styles.chart} data-has-path={pathIds.length > 0 || undefined}>
        {/* Dashed lines cannot be drawn with a dash offset, so each layer is revealed through a mask of solid strokes. */}
        <svg className={styles.links} aria-hidden="true" focusable="false">
          <defs>
            <mask id={`${maskId}-reveal`} maskUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%">
              {links.map((link) => (
                <path key={link.id} className={styles.mask} d={link.d} pathLength={1} data-org-link={link.id} data-level={link.level} />
              ))}
            </mask>
            <mask id={`${maskId}-hook`} maskUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%">
              {activeLinks.map((link) => (
                <path key={link.id} className={styles.mask} d={link.d} pathLength={1} data-org-hook={link.id} />
              ))}
            </mask>
          </defs>
          <g mask={`url(#${maskId}-reveal)`}>
            {links.map((link) => (
              <path key={link.id} className={styles.link} d={link.d} />
            ))}
          </g>
          <g mask={`url(#${maskId}-hook)`}>
            {activeLinks.map((link) => (
              <path key={link.id} className={styles.linkActive} d={link.d} />
            ))}
          </g>
        </svg>
        <ul className={styles.tree}>
          <OrgBranch
            node={root}
            level={0}
            path={path}
            activeId={activeId}
            selectedId={selectedId}
            onPreview={setPreviewId}
            onSelect={(id) => setSelectedId((current) => (current === id ? null : id))}
          />
        </ul>
      </div>
      <p className={`melinda-caption ${styles.line}`} aria-live="polite">
        {describedLine}
      </p>
    </figure>
  );
}
