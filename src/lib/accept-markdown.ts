/**
 * RFC 9110 Accept-header preference check for `text/markdown`.
 * Zero runtime imports so `node --test` and Next.js 16 `src/proxy.ts` share the exact function.
 */
export function prefersMarkdown(acceptHeader: string | null | undefined): boolean {
  if (!acceptHeader) return false;
  let mdQ = -1;
  let htmlQ = -1;

  for (const part of acceptHeader.split(",")) {
    const tokens = part.trim().split(";").map((t) => t.trim());
    const media = tokens[0]?.toLowerCase();
    if (!media) continue;
    let q = 1;
    for (const param of tokens.slice(1)) {
      const m = /^q=([0-9.]+)$/i.exec(param);
      if (m) {
        const parsed = Number.parseFloat(m[1]);
        if (!Number.isNaN(parsed)) q = parsed;
      }
    }
    if (media === "text/markdown") mdQ = Math.max(mdQ, q);
    if (media === "text/html" || media === "application/xhtml+xml") htmlQ = Math.max(htmlQ, q);
  }

  return mdQ > 0 && mdQ >= htmlQ;
}
