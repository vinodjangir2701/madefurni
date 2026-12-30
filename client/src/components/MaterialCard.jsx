export function MaterialCard({ icon, name, spec }) {
  return (
    <div className="flex flex-col items-center text-center">
      <span
        className="flex h-24 w-24 items-center justify-center rounded-full border-2 border-gold bg-white text-3xl shadow-card"
        aria-hidden
      >
        {icon}
      </span>
      <p className="mt-3 font-medium text-ink">{name}</p>
      <p className="text-xs text-ink/50">{spec}</p>
    </div>
  );
}
