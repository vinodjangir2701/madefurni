export function SectionHeading({ eyebrow, title, align = "left" }) {
  return (
    <div className={align === "center" ? "text-center" : "text-left"}>
      {eyebrow && <p className="mb-2 text-sm text-ink/60">{eyebrow}</p>}
      <h2 className="font-display text-2xl font-bold text-ink lg:text-3xl">{title}</h2>
    </div>
  );
}
