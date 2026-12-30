export function TrustPill({ label }) {
  return (
    <div className="flex items-center gap-2">
      <span
        className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-red/10 text-brand-red"
        aria-hidden
      >
        👍
      </span>
      <span className="text-sm font-medium text-ink">{label}</span>
    </div>
  );
}
