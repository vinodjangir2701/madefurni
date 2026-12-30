import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { BeforeAfterCompare } from "@/components/BeforeAfterCompare";
import { MaterialCard } from "@/components/MaterialCard";
import { TrustPill } from "@/components/TrustPill";
import { CtaBanner } from "@/components/CtaBanner";
import { Button } from "@/components/ui/Button";
import { JsonLd } from "@/components/JsonLd";
import { serviceSchema, breadcrumbSchema } from "@/utils/structuredData";
import { buildMetadata } from "@/utils/seo";
import { getServiceBySlug } from "@/api/getServices";

// The schema has no per-service "materials" relation (Material belongs to
// the estimator, not to Service), so the "What Material Should?" section
// has nothing real to fetch yet. Shown as a generic placeholder set until
// that's modeled — everything else on this page is now database-driven.
const PLACEHOLDER_MATERIALS = [
  { icon: "🪵", name: "Plywood", spec: "18mm/12mm/6mm" },
  { icon: "🔩", name: "Hinges", spec: "Soft-close" },
  { icon: "📏", name: "Channels", spec: "Ball-bearing" },
  { icon: "🪑", name: "Finish", spec: "Laminate/Veneer" },
];

export async function generateMetadata({ params }) {
  const service = await getServiceBySlug((await params).slug);
  if (!service) return {};
  return buildMetadata({
    title: service.title,
    description: service.summary ?? service.title,
    path: `/services/${(await params).slug}`,
  });
}

export default async function ServiceDetailPage({ params }) {
  const service = await getServiceBySlug((await params).slug);
  if (!service) notFound();

  const url = `/services/${(await params).slug}`;

  return (
    <>
      <JsonLd
        data={serviceSchema({
          name: service.title,
          description: service.summary ?? service.title,
          url,
        })}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: service.title, path: url },
        ])}
      />

      <PageHero
        title={service.title}
        imageAlt="Made Furni technician repairing a window"
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: service.title },
        ]}
      />

      <section className="mx-auto grid max-w-content gap-10 px-4 py-16 lg:grid-cols-2 lg:px-6">
        <div className="aspect-4/3 rounded-lg bg-surface-off" aria-hidden />
        <div>
          {service.summary && (
            <h2 className="font-display text-3xl font-bold text-ink">{service.summary}</h2>
          )}
          {service.description && (
            <p className="mt-4 text-sm leading-relaxed text-ink/70">{service.description}</p>
          )}
          <div className="mt-6 flex gap-3">
            <Button href="/book-carpenter" variant="accent">
              Book Carpenter →
            </Button>
            <Button href="/contact" variant="outline">
              Chat or Call Us
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-taupe px-4 py-16 text-center text-white lg:px-6">
        <h2 className="font-display text-2xl font-bold lg:text-3xl">
          {service.title} Before and After
        </h2>
        <p className="mx-auto mt-4 max-w-narrow text-sm text-white/80">
          See how a premium vinyl-wrap finish transforms the space — same footprint, modern surface,
          at a fraction of full replacement cost.
        </p>
      </section>

      <section className="mx-auto max-w-content px-4 py-16 lg:px-6">
        <BeforeAfterCompare beforeLabel="Before" afterLabel="After" />
        <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="aspect-square rounded-lg bg-surface-off" aria-hidden />
          ))}
        </div>
      </section>

      <section className="bg-surface-cream px-4 py-16 lg:px-6">
        <h2 className="mb-10 text-center font-display text-2xl font-bold text-ink lg:text-3xl">
          What Material Should ?
        </h2>
        <div className="mx-auto grid max-w-content grid-cols-2 gap-8 md:grid-cols-4">
          {PLACEHOLDER_MATERIALS.map((material, i) => (
            <MaterialCard key={i} {...material} />
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-content gap-10 px-4 py-16 lg:grid-cols-2 lg:px-6">
        <div className="aspect-4/3 rounded-lg bg-surface-off" aria-hidden />
        <div>
          <p className="text-sm text-ink/50">Why madefurni ?</p>
          <h2 className="mt-1 font-display text-3xl font-bold text-ink">
            Trusted Vinyl Wrapping Experts in Dubai
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-ink/70">
            Made furni helps you upgrade kitchens, wardrobes, doors, countertops, bathrooms,
            furniture, floors, and commercial interiors without full renovation.
          </p>
          <div className="mt-6 grid grid-cols-2 gap-4">
            <TrustPill label="Lower Renovation Cost" />
            <TrustPill label="Fast Project Turnaround" />
            <TrustPill label="Mess-Free Installation" />
            <TrustPill label="Premium Finish Options" />
          </div>
        </div>
      </section>

      <CtaBanner
        title="Get A Free Wrapping Quote"
        description={service.description ?? "See how we can bring the same result to your space."}
      />
    </>
  );
}
