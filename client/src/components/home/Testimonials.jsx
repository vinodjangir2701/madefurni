
import { Quote } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";

export function Testimonials({ items = [] }) {
  if (!items.length) return null;

  return (
    <section className="mx-auto max-w-content px-4 py-14 lg:px-6">

      {/* Section heading */}
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <SectionHeading
          eyebrow="Customer Reviews"
          title="What our clients say about us!"
        />

        <p className="max-w-sm text-sm leading-relaxed text-ink/60">
          Your satisfaction inspires our craftsmanship.
          Here's what our customers think about MadeFurni.
        </p>
      </div>

      {/* Review cards */}
      <div className="flex snap-x gap-4 overflow-x-auto pb-4">

        {items.map((t) => (
          <figure
            key={t.id}
            className="group relative flex w-72 shrink-0 snap-start flex-col rounded-lg border border-ink/10 bg-surface-off p-5 transition-all duration-300 hover:border-brand-red/30 hover:shadow-card sm:w-80"
          >
            <div className="mb-5 flex items-center justify-between">
              <span className="flex size-10 items-center justify-center rounded-md bg-brand-red/10 text-brand-red">
                <Quote size={20} fill="currentColor" />
              </span>

              <span className="text-xs font-medium text-ink/40">
                Customer Review
              </span>
            </div>

            <blockquote className="flex-1 text-sm leading-7 text-ink/75">
              {t.quote}
            </blockquote>

            <figcaption className="mt-6 flex items-center gap-3 border-t border-ink/10 pt-4">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand-red text-sm font-semibold uppercase text-white">
                {t.name?.charAt(0) || "C"}
              </span>

              <div className="min-w-0">
                <strong className="block truncate text-sm font-semibold text-ink">
                  {t.name}
                </strong>

                {t.role && (
                  <span className="mt-0.5 block truncate text-xs text-ink/50">
                    {t.role}
                  </span>
                )}
              </div>

              <span className="ml-auto text-xl text-brand-red transition-transform group-hover:translate-x-1">
                →
              </span>
            </figcaption>
          </figure>
        ))}

      </div>
    </section>
  );
}
