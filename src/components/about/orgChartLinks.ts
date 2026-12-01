import type { OrgChartNode } from "@/data/hospitals";

/** One connector from a parent box to one of its children, in chart-local pixels. */
export interface OrgLink {
  /** Id of the child node; the link is that child's reporting line. */
  id: string;
  /** Depth of the child node (1 = reports to the Director). */
  level: number;
  /** SVG path data. */
  d: string;
}

/** Maps each node id to its parent id, so a reporting line can be walked up to the Director. */
export function buildParentMap(root: OrgChartNode): ReadonlyMap<string, string> {
  const parents = new Map<string, string>();
  const visit = (node: OrgChartNode) => {
    for (const child of node.children ?? []) {
      parents.set(child.id, node.id);
      visit(child);
    }
  };
  visit(root);
  return parents;
}

/** The node itself followed by every ancestor up to the root. */
export function reportingPath(id: string | null, parents: ReadonlyMap<string, string>): string[] {
  const path: string[] = [];
  for (let current = id; current; current = parents.get(current) ?? null) path.push(current);
  return path;
}

/** Radius of every bend, so a line hooks into its box instead of turning a sharp corner. */
const CORNER = 6;

/**
 * Measures the rendered boxes and returns one path per parent-child pair.
 *
 * The connector style comes from CSS (`--org-link` on the child item), so layout decisions stay in
 * the stylesheet. Every bend is a small curve (hook-sidebar style, Gaffer 2026-12-01):
 * - `elbow`: down from the parent's bottom centre, across, then down into the child's top centre.
 * - `rail`: down a rail at the left edge of the child list, then hooking right into the child's left side.
 */
export function measureLinks(chart: HTMLElement): OrgLink[] {
  const origin = chart.getBoundingClientRect();
  const links: OrgLink[] = [];

  for (const item of chart.querySelectorAll<HTMLElement>("[data-org-item][data-parent]")) {
    const parentBox = chart.querySelector<HTMLElement>(`[data-org-node="${item.dataset.parent}"]`);
    const childBox = item.querySelector<HTMLElement>(":scope > [data-org-node]");
    const list = item.parentElement;
    if (!parentBox || !childBox || !list) continue;

    const parent = parentBox.getBoundingClientRect();
    const child = childBox.getBoundingClientRect();
    const top = parent.bottom - origin.top;
    let d: string;

    if (getComputedStyle(item).getPropertyValue("--org-link").trim() === "elbow") {
      const fromX = parent.left + parent.width / 2 - origin.left;
      const toX = child.left + child.width / 2 - origin.left;
      const toY = child.top - origin.top;
      const midY = (top + toY) / 2;
      const dx = toX - fromX;
      const r = Math.min(CORNER, Math.abs(dx) / 2, (toY - top) / 4);
      const s = Math.sign(dx);
      d =
        r < 0.5
          ? `M ${fromX} ${top} V ${toY}`
          : `M ${fromX} ${top} V ${midY - r} Q ${fromX} ${midY} ${fromX + s * r} ${midY} H ${toX - s * r} Q ${toX} ${midY} ${toX} ${midY + r} V ${toY}`;
    } else {
      const railX = list.getBoundingClientRect().left - origin.left;
      const toY = child.top + child.height / 2 - origin.top;
      const r = Math.min(CORNER, (toY - top) / 2);
      d = `M ${railX} ${top} V ${toY - r} Q ${railX} ${toY} ${railX + r} ${toY} H ${child.left - origin.left}`;
    }

    links.push({ id: item.dataset.orgItem ?? "", level: Number(item.dataset.level), d });
  }
  return links;
}
