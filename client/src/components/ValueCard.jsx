export function ValueCard({ icon, title, description }) {
  return (
    <div className="rounded-lg bg-linear-to-b from-gold to-gold-light p-6">
      <span
        className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-ink/10 text-lg"
        aria-hidden
      >
        {icon}
      </span>
      <h3 className="font-display text-lg font-bold text-ink">{title}</h3>
      <p className="mt-2 text-sm text-ink/70">{description}</p>
    </div>
  );
}
