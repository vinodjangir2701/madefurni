import { Quote } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { Carousel } from "@/components/ui/Carousel";

export function Testimonials({ items = [] }) {
  if (!items.length) return null;

  return (
    <section className="bg-surface-off">
      <div className="section-wrap">
        <SectionHeading
          eyebrow="Customer Reviews"
          title="What our clients say about us"
          subtitle="Your satisfaction inspires our craftsmanship."
        />

        <Carousel label="Customer reviews" itemClassName="w-[85%] sm:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.7rem)]">
          {items.map((t, i) => (
            <figure
              key={t.id ?? t._id ?? i}
              className="flex h-full flex-col rounded-lg border border-ink/10 bg-white p-6 transition-colors hover:border-brand-red/30"
            >
              <Quote size={28} fill="currentColor" className="text-brand-red/80" aria-hidden />
              <blockquote className="mt-4 flex-1 text-sm leading-7 text-ink/75">{t.quote}</blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-ink/10 pt-4">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand-red text-sm font-semibold uppercase text-white">
                  {t.name?.charAt(0) || "C"}
                </span>
                <span className="min-w-0">
                  <strong className="block truncate text-sm font-semibold">{t.name}</strong>
                  {t.role && <span className="block truncate text-xs text-ink/50">{t.role}</span>}
                </span>
              </figcaption>
            </figure>
          ))}
        </Carousel>
      </div>
    </section>
  );
}
