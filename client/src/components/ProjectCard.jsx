import { Button } from "./ui/Button";

export function ProjectCard({ project }) {
  return (
    <article className="overflow-hidden rounded-lg bg-white shadow-card">
      <div className="aspect-4/3 bg-surface-off" aria-hidden />
      <div className="p-5">
        <p className="flex items-center gap-1 text-sm text-ink/60">
          <span aria-hidden>📍</span>
          {project.location}
        </p>
        <p className="mt-2 text-sm text-ink/70">{project.excerpt}</p>
        <Button href={`/projects/${project.slug}`} variant="outline" size="sm" className="mt-4">
          View Project Details
        </Button>
      </div>
    </article>
  );
}
