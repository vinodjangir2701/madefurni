/** lines: [{ text, href? }] - ek card me ek se zyada number aa sakte hain */
export function ContactInfoCard({ icon: Icon, label, lines }) {
  return (
    <div className="flex h-full flex-col gap-4 rounded-lg  bg-surface-off p-6 transition duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-elevated">
      <span className="flex size-12 items-center justify-center rounded-full bg-white text-brand-red">
        <Icon size={22} aria-hidden />
      </span>
      <div>
        <p className="text-sm text-muted">{label}</p>
        {lines.map(({ text, href }) =>
          href ? (
            <a key={text} href={href} className="block break-words font-semibold text-ink hover:text-brand-red">
              {text}
            </a>
          ) : (
            <p key={text} className="font-semibold text-ink">
              {text}
            </p>
          ),
        )}
      </div>
    </div>
  );
}
