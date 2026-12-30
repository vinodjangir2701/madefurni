import { PageHero } from "@/components/PageHero";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { faqPageSchema, breadcrumbSchema } from "@/utils/structuredData";
import { buildMetadata } from "@/utils/seo";
import { getJson } from "@/utils/getJson";

export const metadata = buildMetadata({
  title: "Frequently Asked Questions",
  description: "Answers to common questions about Made Furni's services, pricing, and process.",
  path: "/faq",
});

async function getFaqs() {
  return getJson("/api/faqs", []);
}

export default async function FaqPage() {
  const faqs = await getFaqs();

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "FAQ", path: "/faq" },
        ])}
      />
      {faqs.length > 0 && <JsonLd data={faqPageSchema(faqs)} />}

      <PageHero
        title="Frequently Asked Questions"
        imageAlt="Made Furni technician repairing a window"
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "FAQ", href: "/faq" },
        ]}
      />

      <section className="mx-auto max-w-content px-4 py-16 lg:px-6">
        {faqs.length === 0 ? (
          <p className="text-sm text-ink/50">No FAQs published yet — check back soon.</p>
        ) : (
          <FaqAccordion items={faqs} />
        )}
      </section>
    </>
  );
}
