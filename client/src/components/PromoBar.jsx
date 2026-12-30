import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function PromoBar({ badge, message }) {
  return (
    <div className="bg-promo-gradient text-white hidden sm:block">
      <div className="mx-auto flex max-w-content items-stretch justify-between gap-3 pl-4 text-sm lg:pl-6">
        <span className="my-2 hidden self-center rounded-sm bg-white px-3 py-0.5 text-xs font-bold italic text-brand-red sm:block">
          {badge}
        </span>
        <span className="self-center py-2">{message}</span>
        <Link
          href="/book-carpenter"
          className="flex shrink-0 items-center gap-1.5 bg-gold py-2 pl-6 pr-4 font-semibold text-ink [clip-path:polygon(14px_0,100%_0,100%_100%,0_100%)]"
        >
          Book Carpenter <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
}
