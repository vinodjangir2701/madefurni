import { PageHero } from "@/components/PageHero";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/utils/structuredData";
import { buildMetadata } from "@/utils/seo";

export const metadata = buildMetadata({
  title: "Our Process",
  description: "How a Made Furni project goes from enquiry to finished work.",
  path: "/process",
});

const STEPS = [
  {
    title: "Enquiry",
    description: "Submit a contact form, request an estimate, or send a WhatsApp message.",
  },
  {
    title: "Estimate",
    description:
      "We give you an approximate price range and, for larger jobs, schedule an on-site survey.",
  },
  {
    title: "Confirmation",
    description: "You approve the scope and materials — we lock in a date.",
  },
  {
    title: "Execution",
    description: "Our team carries out the work with minimal disruption to your space.",
  },
  { title: "Handover", description: "Final inspection together, and you're set." },
];

export default function ProcessPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Our Process", path: "/process" },
        ])}
      />

      <PageHero
        title="Our Process"
        imageAlt="Made Furni technician repairing a window"
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Our Process", href: "/process" },
        ]}
      />

      <section className="mx-auto max-w-content px-4 py-16 lg:px-6">
        <ol className="grid gap-6 md:grid-cols-5">
          {STEPS.map((step, i) => (
            <li key={step.title} className="rounded-lg border border-ink/10 bg-white p-5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-red text-sm font-bold text-white">
                {i + 1}
              </span>
              <h2 className="mt-3 font-display text-base font-bold text-ink">{step.title}</h2>
              <p className="mt-2 text-sm text-ink/60">{step.description}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
