import { HeroSlider } from "@/components/home/HeroSlider";
import { CategoryStrip } from "@/components/home/CategoryStrip";
import { Estimator } from "@/components/home/Estimator";
import { BeforeAfter } from "@/components/home/BeforeAfter";
import { Services } from "@/components/home/Services";
import { HowWeWork } from "@/components/home/HowWeWork";
import { GuidanceForm } from "@/components/home/GuidanceForm";
import { Testimonials } from "@/components/home/Testimonials";
import { NeedPicker } from "@/components/home/NeedPicker";
import { DamageCta } from "@/components/home/DamageCta";
import { WhyMadeFurni } from "@/components/home/WhyMadeFurni";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { FinalCta, MobileActionBar } from "@/components/home/FinalCta";
import { getPublishedProjects } from "@/api/getProjects";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { faqPageSchema } from "@/utils/structuredData";
import { buildMetadata } from "@/utils/seo";
import { getEstimatorConfigurations } from "@/api/getEstimatorConfigurations";
import { getJson } from "@/utils/getJson";

export const metadata = buildMetadata({
  title: "Made Furni — Precision Woodworking & Furniture Services",
  description:
    "Custom builds, furniture restoration, modular kitchens & wardrobes, office furniture and doorstep repair — get an instant estimate.",
  path: "/",
});

export default async function HomePage() {
  const [configurations, services, testimonials, faqs, projects] = await Promise.all([
    getEstimatorConfigurations(),
    getJson("/api/services", []),
    getJson("/api/testimonials", []),
    getJson("/api/faqs", []),
    getPublishedProjects(),
  ]);

  return (
    <>
      <HeroSlider />
      <CategoryStrip />
      <NeedPicker />
      <Estimator configurations={configurations} />
      <DamageCta />
      <BeforeAfter />
      <Services services={services} />
      <WhyMadeFurni />
      <section className="mx-auto max-w-content px-4 lg:px-6">
        <HowWeWork />
        <GuidanceForm />
      </section>
      <FeaturedProjects projects={projects} />
      <Testimonials items={testimonials} />
      {faqs.length > 0 && (
        <section className="mx-auto max-w-content px-4 py-14 lg:px-6">
          <JsonLd data={faqPageSchema(faqs)} />
          <h2 className="mb-8 text-center text-section font-semibold">Frequently Asked questions</h2>
          <FaqAccordion items={faqs} />
        </section>
      )}
      <FinalCta />
      <MobileActionBar />
    </>
  );
}
