const TONE_CLASSES = {
  neutral: "bg-surface-off text-ink/60",
  success: "bg-success/10 text-success",
  warning: "bg-gold/25 text-ink",
  error: "bg-error/10 text-error",
  info: "bg-taupe/15 text-taupe",
  brand: "bg-brand-red/10 text-brand-red",
};

export function Badge({ children, tone = "neutral" }) {
  return (
    <span
      className={`inline-flex items-center rounded-pill px-2.5 py-0.5 text-xs font-medium capitalize ${TONE_CLASSES[tone]}`}
    >
      {children}
    </span>
  );
}

// Maps the free-text `status` strings already stored on leads
// (ContactRequest/BookingRequest/EstimateRequest/DamageUploadRequest all
// use "new" | "contacted" | "converted" | "closed") to a tone, so callers
// don't have to duplicate this switch everywhere.
export function StatusBadge({ status }) {
  const tone =
    status === "converted"
      ? "success"
      : status === "closed"
        ? "neutral"
        : status === "contacted"
          ? "info"
          : "brand"; // "new"
  return <Badge tone={tone}>{status}</Badge>;
}
