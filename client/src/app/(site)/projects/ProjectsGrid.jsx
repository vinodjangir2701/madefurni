"use client";

import { useState } from "react";
import { ProjectCard } from "@/components/ProjectCard";
import { Button } from "@/components/ui/Button";

const PAGE_SIZE = 4;

export function ProjectsGrid({ projects }) {
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const visible = projects.slice(0, visibleCount);
  const hasMore = visibleCount < projects.length;

  if (projects.length === 0) {
    return <p className="text-sm text-ink/50">No projects published yet — check back soon.</p>;
  }

  return (
    <>
      <div className="grid gap-6 md:grid-cols-2">
        {visible.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>

      {hasMore && (
        <div className="mt-10 flex justify-center">
          <Button variant="accent" onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}>
            ↻ Load More
          </Button>
        </div>
      )}
    </>
  );
}
