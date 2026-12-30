import { PageHero } from "@/components/PageHero";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/utils/structuredData";
import { buildMetadata } from "@/utils/seo";
import { getJson } from "@/utils/getJson";

export const metadata = buildMetadata({
  title: "Customer Reviews",
  description: "What Made Furni customers say about our work.",
  path: "/reviews",
});

async function getTestimonials() {
  return getJson("/api/testimonials", []);
}

export default async function ReviewsPage() {
  const testimonials = await getTestimonials();

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Reviews", path: "/reviews" },
        ])}
      />

      <PageHero
        title="Customer Reviews"
        imageAlt="Made Furni technician repairing a window"
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Reviews", href: "/reviews" },
        ]}
      />

      <section className="mx-auto max-w-content px-4 py-16 lg:px-6">
        {testimonials.length === 0 ? (
          <p className="text-sm text-ink/50">No reviews published yet.</p>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t) => (
              <div key={t.id} className="rounded-lg border border-ink/10 bg-white p-6">
                <p className="text-sm text-gold">{"★".repeat(t.rating)}</p>
                <p className="mt-3 text-sm leading-relaxed text-ink/70">&ldquo;{t.quote}&rdquo;</p>
                <p className="mt-4 text-sm font-medium text-ink">
                  {t.name} {t.role && <span className="font-normal text-ink/50">— {t.role}</span>}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
