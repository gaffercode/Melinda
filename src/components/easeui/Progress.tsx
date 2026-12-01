// Adapted from https://easeui.dev/r/progress. MIT, see ./LICENSE.md.
export function Progress({ value, label }: { value: number; label: string }) {
  const clamped = Math.round(Math.min(100, Math.max(0, value)));
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={clamped}
      className="reading-progress"
    >
      <div style={{ transform: `scaleX(${clamped / 100})` }} />
    </div>
  );
}
