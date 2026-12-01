// Adapted from https://easeui.dev/r/alert. MIT, see ./LICENSE.md.
import type { ReactNode } from "react";

export function Alert({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="patient-alert melinda-result-update" role="status">
      <p className="melinda-h3">{title}</p>
      <div className="melinda-body mt-1">{children}</div>
    </div>
  );
}
