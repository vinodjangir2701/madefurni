/**
 * Simple labeled side-by-side version (Project Detail page:
 * "BEFORE HOTEL BEDROOM FURNITURE" / "AFTER HOTEL BEDROOM FURNITURE").
 * For the Service Detail page's draggable-handle slider variant, swap the
 * static grid below for a client component with a pointer-driven clip-path —
 * left as a follow-up since it needs the real before/after image pair first.
 */
export function BeforeAfterCompare({ beforeLabel, afterLabel }) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {[beforeLabel, afterLabel].map((label) => (
        <figure
          key={label}
          className="relative aspect-4/3 overflow-hidden rounded-lg bg-surface-off"
        >
          <figcaption className="absolute inset-x-0 bottom-0 bg-ink/90 py-2 text-center text-xs font-semibold uppercase tracking-wide text-white">
            {label}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
