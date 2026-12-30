import Link from "next/link";
import { ChevronRight } from "lucide-react";

export function Breadcrumb({ items }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-1.5 text-xs text-ink/50">
      {
        items.map((item, i) => (
          <span key={item.label} className="flex items-center gap-1.5">
            {i > 0 && <ChevronRight size={12} className="text-ink/30" />}
            {
              item.href
                ?
                (
                  <Link href={item.href} className="hover:text-brand-red">
                    {item.label}
                  </Link>
                )
                :
                (
                  <span className="text-ink/70" aria-current="page">
                    {item.label}
                  </span>
                )
            }
          </span>
        ))}
    </nav>
  );
}
