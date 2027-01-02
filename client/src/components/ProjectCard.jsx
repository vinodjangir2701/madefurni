
import { MapPin, ArrowUpRight } from "lucide-react";
import { Button } from "./ui/Button";

export function ProjectCard({ project }) {
  return (
    <article className="group overflow-hidden rounded-xl border border-ink/5 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-elevated">

      {/* Project Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-surface-off">
        {project.image ? (
          <img
            src={project.image}
            alt={project.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <span className="text-sm font-medium text-ink/30">
              Project Preview
            </span>
          </div>
        )}

        {/* Location Badge */}
        <div className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-xs font-medium text-ink shadow-sm backdrop-blur-sm">
          <MapPin size={13} className="text-brand-red" />
          {project.location}
        </div>
      </div>

      {/* Project Content */}
      <div className="p-5 sm:p-6">
        <h3 className="text-h3 line-clamp-1 transition-colors group-hover:text-brand-red">
          {project.title}
        </h3>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink/60">
          {project.excerpt}
        </p>

        {/* Footer */}
        <div className="mt-5 flex items-center justify-between border-t border-ink/10 pt-4">
          <span className="text-xs font-semibold uppercase tracking-wider text-ink/40">
            Completed Project
          </span>

          <Button
            href={`/projects/${project.slug}`}
            variant="outline"
            size="sm"
            className="group/btn gap-2"
          >
            View Details
            <ArrowUpRight
              size={16}
              className="transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
            />
          </Button>
        </div>
      </div>
    </article>
  );
}
