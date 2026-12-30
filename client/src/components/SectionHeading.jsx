import Link from "next/link";
import { ArrowRight } from "lucide-react";

/** Home page ke har section ka heading yahin se banta hai, taaki sab ek jaisa dikhe. */
export function SectionHeading({ eyebrow, title, subtitle, action, align = "center" }) {
  const centered = align === "center";

  return (
    <div
      className={`mb-8 flex flex-col gap-3 ${
        centered ? "items-center text-center" : "sm:flex-row sm:items-end sm:justify-between"
      }`}
    >
      <div className={centered ? "max-w-2xl" : ""}>
        {eyebrow && (
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-brand-red">{eyebrow}</p>
        )}
        <h2 className="text-section font-semibold">{title}</h2>
        {subtitle && <p className="mt-2 text-base text-ink/60 lg:text-lg">{subtitle}</p>}
      </div>
      {action && (
        <Link href={action.href} className="flex shrink-0 items-center gap-2 font-semibold text-brand-red">
          {action.label} <ArrowRight size={16} />
        </Link>
      )}
    </div>
  );
}
