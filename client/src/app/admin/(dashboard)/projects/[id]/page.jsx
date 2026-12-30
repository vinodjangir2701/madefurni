import { notFound } from "next/navigation";
import { adminFetch } from "@/api/adminFetch";
import { ProjectForm } from "../ProjectForm";
import { GalleryManager } from "@/components/admin/GalleryManager";

export default async function EditProjectPage({ params }) {
  const project = await adminFetch(`/api/admin/projects/${(await params).id}`);
  if (!project) notFound();

  const initialValues = {
    title: project.title,
    slug: project.slug,
    client: project.client ?? "",
    location: project.location ?? "",
    story: project.story ?? "",
    problem: project.problem ?? "",
    solution: project.solution ?? "",
    categoryId: project.categoryId,
  };

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-ink">Edit Project</h1>
      <ProjectForm projectId={project.id} initialValues={initialValues} />

      <div className="mt-10 max-w-2xl">
        <h2 className="font-display text-lg font-bold text-ink">Gallery</h2>
        <p className="mt-1 text-sm text-ink/60">
          Before/after/gallery images shown on this project&apos;s public page.
        </p>
        <div className="mt-4">
          <GalleryManager
            images={project.images}
            addEndpoint={`/api/admin/projects/${project.id}/images`}
            deleteEndpointBase={`/api/admin/projects/${project.id}/images`}
            withStage
          />
        </div>
      </div>
    </div>
  );
}
