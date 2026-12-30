import { PageHero } from "@/components/PageHero";
import { Button } from "@/components/ui/Button";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/utils/structuredData";
import { buildMetadata } from "@/utils/seo";
import { getPublishedServices } from "@/api/getServices";

export const metadata = buildMetadata({
  title: "Services",
  description:
    "Woodwork, modular kitchens, wardrobes, furniture restoration, office furniture, and interior vinyl wrapping.",
  path: "/services",
});

export default async function ServicesPage() {
  const services = await getPublishedServices();

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />

      <PageHero
        title="Our Services"
        imageAlt="Made Furni technician repairing a window"
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
        ]}
      />

      <section className="mx-auto max-w-content px-4 py-16 lg:px-6">
        {services.length === 0 ? (
          <p className="text-sm text-ink/50">No services published yet — check back soon.</p>
        ) : (
          <div className="grid gap-6 md:grid-cols-3">
            {services.map((service) => (
              <div key={service.slug} className="rounded-lg border border-ink/10 bg-white p-6">
                <div className="mb-4 aspect-4/3 rounded bg-surface-off" aria-hidden />
                <h2 className="font-display text-lg font-bold text-ink">{service.title}</h2>
                <p className="mt-2 text-sm text-ink/60">{service.summary}</p>
                <Button
                  href={`/services/${service.slug}`}
                  variant="outline"
                  size="sm"
                  className="mt-4"
                >
                  View Service
                </Button>
              </div>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
