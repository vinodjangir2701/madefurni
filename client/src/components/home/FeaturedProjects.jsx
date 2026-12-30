import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";

export function FeaturedProjects({ projects }) {
  if (!projects.length) return null;

  return (
    <section className="reveal mx-auto max-w-content px-4 py-14 lg:px-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <h2 className="text-section font-semibold">Recent Projects</h2>
        <Link href="/projects" className="flex items-center gap-2 font-semibold text-brand-red">
          View all <ArrowRight size={16} />
        </Link>
      </div>

      <ul className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2">
        {projects.slice(0, 6).map((project) => (
          <li
            key={project.slug}
            className={`shrink-0 snap-start ${projects.length === 1 ? "w-full" : "w-[85%] sm:w-[30rem]"}`}
          >
            <Link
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
          </li>
        ))}
      </ul>
    </section>
  );
}
