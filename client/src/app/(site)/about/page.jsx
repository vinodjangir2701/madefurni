import { PageHero } from "@/components/PageHero";
import { ValueCard } from "@/components/ValueCard";
import { TrustPill } from "@/components/TrustPill";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { faqPageSchema, breadcrumbSchema } from "@/utils/structuredData";
import { buildMetadata } from "@/utils/seo";

export const metadata = buildMetadata({
  title: "About Us",
  description:
    "Made Furni is a Dubai-based furniture and vinyl wrapping specialist — professional woodworking, kitchen and wardrobe upgrades, and interior wrapping.",
  path: "/about",
});

// TODO: source from CMS (`pages` + `faqs` tables) once the admin panel is wired up.
const faqs = [
  {
    question: "Where can I find the nearest Asian store ?",
    answer:
      "You can use the store locator tool on the website to find the nearest Asian Paints store. Simply enter your location to get a list of nearby stores.",
  },
  { question: "How can I contact madefurni store ?", answer: "" },
  { question: "How do I choose the right color for my home ?", answer: "" },
  { question: "Can I get help with color selection from Asian Paints ?", answer: "" },
];

export default function AboutPage() {
  const answeredFaqs = faqs.filter((f) => f.answer);

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About Us", path: "/about" },
        ])}
      />
      {answeredFaqs.length > 0 && <JsonLd data={faqPageSchema(answeredFaqs)} />}

      <PageHero
        title="About madefurni"
        imageAlt="Made Furni technician repairing a window"
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "About Us", href: "/about" },
        ]}
      />

      <section className="mx-auto grid max-w-content gap-10 px-4 py-16 lg:grid-cols-2 lg:px-6">
        <div className="aspect-4/3 rounded-lg bg-surface-off" aria-hidden />
        <div>
          <h2 className="font-display text-3xl font-bold text-ink">
            Madefurni - Professional woodworking
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-ink/70">
            Carlton Hotel wanted to refresh outdated and dark interior areas without traditional
            renovation. The goal was to improve the hotel&apos;s look while avoiding high
            replacement costs, long downtime, dust, noise, and guest disruption.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-ink/70">
            Wrap Zone upgraded key hotel areas using premium vinyl wrapping for reception.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-content px-4 pb-16 lg:px-6">
        <h2 className="mb-4 font-display text-2xl font-bold text-ink">Who We Are</h2>
        <blockquote className="border-l-2 border-brand-red pl-4 text-sm leading-relaxed text-ink/70">
          Carlton Hotel wanted to refresh outdated and dark interior areas without traditional
          renovation. The goal was to improve the hotel&apos;s look while avoiding high replacement
          costs, long downtime, dust, noise, and guest disruption. Wrap Zone upgraded key hotel
          areas using premium vinyl wrapping for reception.
        </blockquote>
      </section>

      <section className="bg-taupe px-4 py-16 lg:px-6">
        <div className="mx-auto grid max-w-content gap-6 md:grid-cols-3">
          <ValueCard
            icon="🧰"
            title="What We Do"
            description="We transform existing surfaces with premium vinyl wrapping for homes and commercial spaces in Dubai. Our services cover kitchens, wardrobes, doors, countertops, backsplash, bathrooms, furniture, walls, floors, offices, retail spaces, hotels, restaurants, elevators, and yacht interiors."
          />
          <ValueCard
            icon="🗂️"
            title="Our Approach"
            description="We start by checking the surface, space, and finish required. Our team prepares the area, recommends suitable vinyl films, applies the wrap with professional tools, and completes the work with clean trimming, sealing, final inspection, quality assurance, and client approval."
          />
          <ValueCard
            icon="🤝"
            title="Our Promise"
            description="We focus on clean work, clear guidance, premium film selection, and professional installation — whether it's a small kitchen upgrade or a full commercial interior transformation, delivering a finish that looks modern, feels premium, and supports daily use."
          />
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
            furniture, floors, and commercial interiors without full renovation. Our team uses
            premium architectural vinyl films, proper surface preparation, and clean installation
            methods to deliver a modern finish with less mess and faster turnaround.
          </p>
          <div className="mt-6 grid grid-cols-2 gap-4">
            <TrustPill label="Lower Renovation Cost" />
            <TrustPill label="Fast Project Turnaround" />
            <TrustPill label="Mess-Free Installation" />
            <TrustPill label="Premium Finish Options" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-content px-4 pb-16 lg:px-6">
        <h2 className="mb-8 text-center font-display text-2xl font-bold text-ink lg:text-3xl">
          Frequently Asked questions
        </h2>
        <FaqAccordion items={answeredFaqs} />
      </section>
    </>
  );
}
