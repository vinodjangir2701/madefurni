import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { StoryCard } from "@/components/StoryCard";
import { BeforeAfterCompare } from "@/components/BeforeAfterCompare";
import { CtaBanner } from "@/components/CtaBanner";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/utils/structuredData";
import { buildMetadata } from "@/utils/seo";
import { getProjectBySlug } from "@/api/getProjects";

export async function generateMetadata({ params }) {
  const project = await getProjectBySlug((await params).slug);
  if (!project) return {};
  return buildMetadata({
    title: project.title,
    description: project.story ?? `${project.title} — a Made Furni project.`,
    path: `/projects/${(await params).slug}`,
  });
}

export default async function ProjectDetailPage({ params }) {
  const project = await getProjectBySlug((await params).slug);
  if (!project) notFound();

  const url = `/projects/${(await params).slug}`;

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
          { name: project.title, path: url },
        ])}
      />
      <PageHero
        title={project.title}
        imageAlt="Made Furni technician repairing a window"
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Projects", href: "/projects" },
          { label: project.title },
        ]}
      />

      <section className="mx-auto grid max-w-content gap-10 px-4 py-16 lg:grid-cols-2 lg:px-6">
        <div className="aspect-4/3 rounded-lg bg-surface-off" aria-hidden />
        <div>
          <h2 className="font-display text-3xl font-bold text-ink">{project.title}</h2>
          {project.story && (
            <p className="mt-4 text-sm leading-relaxed text-ink/70">{project.story}</p>
          )}

          <div className="mt-8 flex gap-10">
            {project.date && (
              <div>
                <span className="mb-1 block text-2xl" aria-hidden>
                  📅
                </span>
                <p className="text-xs text-ink/50">Date</p>
                <p className="font-medium text-ink">{project.date}</p>
              </div>
            )}
            <div>
              <span className="mb-1 block text-2xl" aria-hidden>
                🛡️
              </span>
              <p className="text-xs text-ink/50">Client</p>
              <p className="font-medium text-ink">{project.client}</p>
            </div>
          </div>
        </div>
      </section>

      {(project.story || project.problem || project.solution) && (
        <section className="bg-surface-off px-4 py-16 lg:px-6">
          <h2 className="mb-8 text-center font-display text-2xl font-bold text-ink lg:text-3xl">
            {project.client} Working Story
          </h2>
          <div className="mx-auto grid max-w-content gap-6 md:grid-cols-3">
            <StoryCard title="Story" body={project.story ?? "—"} />
            <StoryCard title="Problem" body={project.problem ?? "—"} />
            <StoryCard title="Solutions" body={project.solution ?? "—"} />
          </div>
        </section>
      )}

      <section className="mx-auto max-w-content px-4 py-16 lg:px-6">
        <h2 className="mb-8 text-center font-display text-2xl font-bold text-ink lg:text-3xl">
          Project Work Before and After Images
        </h2>
        <BeforeAfterCompare
          beforeLabel={`Before ${project.client} Furniture`}
          afterLabel={`After ${project.client} Furniture`}
        />
      </section>

      <CtaBanner
        title="Get A Free Wrapping Quote"
        description={project.story ?? `See how we can bring the same result to your space.`}
      />
    </>
  );
}
