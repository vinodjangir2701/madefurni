import { PageHero } from "@/components/PageHero";
import { CategoryIconNav } from "@/components/CategoryIconNav";
import { FaqAccordion } from "@/components/FaqAccordion";
import { ProjectsGrid } from "./ProjectsGrid";
import { JsonLd } from "@/components/JsonLd";
import { faqPageSchema, breadcrumbSchema } from "@/utils/structuredData";
import { buildMetadata } from "@/utils/seo";
import { getPublishedProjects } from "@/api/getProjects";
import bannerImage from "@/assets/contact/banner.jpg";
import { Testimonials } from "@/components/home/Testimonials";
import { getJson } from "@/utils/getJson";

export const metadata = buildMetadata({
  title: "Projects",
  description: "Browse completed Made Furni woodworking, furniture and interior wrapping projects.",
  path: "/projects",
});

const faqs = [
  {
    question: "Where can I find the nearest Asian store ?",
    answer:
      "You can use the store locator tool on the website to find the nearest Asian Paints store. Simply enter your location to get a list of nearby stores.",
  },
];

export default async function ProjectsPage() {

  const [testimonials, faqs] = await Promise.all([
    getJson("/api/testimonials", []),
    getJson("/api/faqs", []),
  ]);

  const projects = await getPublishedProjects();

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
        ])}
      />
      <JsonLd data={faqPageSchema(faqs)} />

      <PageHero
        title="Precision Woodworking & Funniture Services"
        image={bannerImage}
        imageAlt="Made Furni technician repairing a window"
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Projects", href: "/projects" },
        ]}
      />
      <CategoryIconNav />

      <section className="mx-auto max-w-content px-4 pb-16 lg:px-6 mt-10">
        <ProjectsGrid projects={projects} />
      </section>

      <section className="mb-20">
        <Testimonials items={testimonials} />
      </section>


      <section className="mx-auto max-w-content px-4 pb-16 lg:px-6">
        <h2 className="mb-8 text-center font-display text-2xl font-bold text-ink lg:text-3xl">
          Frequently Asked questions
        </h2>
        <FaqAccordion items={faqs} />
      </section>



    </>
  );
}
