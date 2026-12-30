import { PageHero } from "@/components/PageHero";
import { Button } from "@/components/ui/Button";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/utils/structuredData";
import { buildMetadata } from "@/utils/seo";

export const metadata = buildMetadata({
  title: "Careers",
  description: "Join the Made Furni team.",
  path: "/careers",
});

export default function CareersPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Careers", path: "/careers" },
        ])}
      />

      <PageHero
        title="Careers"
        imageAlt="Made Furni technician repairing a window"
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Careers", href: "/careers" },
        ]}
      />

      <section className="mx-auto max-w-narrow px-4 py-16 text-center lg:px-6">
        <h2 className="font-display text-2xl font-bold text-ink">
          We&apos;re not actively hiring right now
        </h2>
        <p className="mt-3 text-sm text-ink/70">
          But we&apos;re always happy to hear from skilled carpenters, installers, and craftspeople.
          Send us your details and we&apos;ll reach out when a role opens up.
        </p>
        <div className="mt-6">
          <Button href="/contact" variant="accent">
            Get in Touch
          </Button>
        </div>
      </section>
    </>
  );
}
