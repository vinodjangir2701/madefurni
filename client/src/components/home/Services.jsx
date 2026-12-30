import { SectionHeading } from "@/components/SectionHeading";
import Link from "next/link";

export function Services({ services }) {
  if (!services.length) return null;

  return (
    <section className="bg-surface-off">
      <div className="section-wrap">
      <SectionHeading
        title="Our Services"
        subtitle="See the transformation we deliver"
        action={{ href: "/services", label: "All services" }}
        align="left"
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {
          services.slice(0, 6).map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              /* Photo: public/images/services/<slug>.jpg */
              style={{ backgroundImage: `url(/images/services/${service.slug}.jpg)` }}
              className="group flex aspect-[4/3] items-end overflow-hidden rounded-lg bg-taupe bg-cover bg-center shadow-card transition-transform duration-300 hover:-translate-y-1 hover:shadow-elevated"
            >
              <span className="block w-full bg-ink/60 p-5 text-white transition-colors group-hover:bg-brand-red/85 text-center">
                <span className="block text-xl font-semibold leading-tight">{service.title}</span>
                {/* <span className="mt-2 block text-sm">{service.summary}</span> */}
              </span>
            </Link>
          ))
        }
      </div>
      </div>
    </section>
  );
}
