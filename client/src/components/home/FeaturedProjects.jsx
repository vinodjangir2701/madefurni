import { SectionHeading } from "@/components/SectionHeading";
import Link from "next/link";
import { Carousel } from "@/components/ui/Carousel";
import { MapPin } from "lucide-react";

export function FeaturedProjects({ projects }) {
  if (!projects.length) return null;

  return (
    <section className="reveal section-wrap">
      <SectionHeading title="Recent Projects" align="left" action={{ href: "/projects", label: "View all" }} />

      <Carousel label="Recent projects" itemClassName={projects.length === 1 ? "w-full" : "w-[85%] sm:w-[30rem]"}>
        {projects.slice(0, 6).map((project) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              style={project.image ? { backgroundImage: `url(${project.image})` } : undefined}
              className="group flex h-80 flex-col justify-end rounded-lg bg-taupe bg-cover bg-center"
            >
              <span className="rounded-b-lg bg-linear-to-t from-ink via-ink/85 to-transparent p-6 pt-16 text-white">
                {project.location && (
                  <span className="flex items-center gap-1 text-sm text-gold">
                    <MapPin size={14} /> {project.location}
                  </span>
                )}
                <span className="mt-2 block text-xl font-semibold leading-snug group-hover:underline">
                  {project.title}
                </span>
                <span className="mt-2 line-clamp-2 block text-sm text-white/75">{project.excerpt}</span>
              </span>
            </Link>
        ))}
      </Carousel>
    </section>
  );
}
