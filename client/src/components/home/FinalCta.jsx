import Link from "next/link";
import { ArrowRight, Camera } from "lucide-react";

export function FinalCta() {
  return (
    <section className="mx-auto max-w-content px-4 py-0 sm:py-14 lg:px-6">
      <div className="reveal rounded-lg bg-promo-gradient px-6 py-14 text-center text-white">
        <h2 className="text-section font-semibold">Let&apos;s fix it, build it or make it new</h2>
        <p className="mx-auto mt-3 max-w-xl text-white/90">
          Book a carpenter visit or send us a photo of the work you need.
        </p>
        <div className="mt-8 hidden sm:flex flex-wrap justify-center gap-3">
          <Link href="/book-carpenter" className="inline-flex items-center gap-2 rounded-md bg-white px-7 py-3 font-semibold text-ink hover:bg-surface-cream">
            Book Carpenter <ArrowRight size={16} />
          </Link>
          <Link href="/upload-damage-photo" className="inline-flex items-center gap-2 rounded-md border border-white px-7 py-3 font-semibold hover:bg-white/10">
            <Camera size={16} /> Send a photo
          </Link>
        </div>
      </div>
    </section>
  );
}

/** Mobile par neeche chipka hua action bar; footer aate hi apne aap hat jaata hai. */
export function MobileActionBar() {
  return (
    <div className="sticky bottom-0 z-30 grid grid-cols-2 gap-2 bg-white/95 p-3 px-4 backdrop-blur lg:hidden">
      <Link href="/upload-damage-photo" className="flex items-center justify-center gap-2 rounded-md border border-ink py-2.5 text-sm font-semibold">
        <Camera size={16} /> Send photo
      </Link>
      <Link href="/book-carpenter" className="flex items-center justify-center gap-2 rounded-md bg-brand-red py-2.5 text-sm font-semibold text-white">
        Book Carpenter
      </Link>
    </div>
  );
}
