export function ContactInfoCard({ icon: Icon, label, value, href }) {
  const content = (
    <div className="flex h-full flex-col gap-4 rounded-lg bg-surface-off p-6">
      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-brand-red shadow-card">
        <Icon size={20} aria-hidden />
      </span>
      <div>
        <p className="text-sm text-ink/60">{label}</p>
        <p className="font-medium text-taupe">{value}</p>
      </div>
    </div>
  );

  return href ? (
    <a href={href} className="block h-full">
      {content}
    </a>
  ) : (
    content
  );
}
