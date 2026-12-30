import { notFound } from "next/navigation";
import { adminFetch } from "@/api/adminFetch";
import { ServiceForm } from "../ServiceForm";
import { GalleryManager } from "@/components/admin/GalleryManager";

export default async function EditServicePage({ params }) {
  const service = await adminFetch(`/api/admin/services/${(await params).id}`);
  if (!service) notFound();

  const initialValues = {
    title: service.title,
    slug: service.slug,
    summary: service.summary ?? "",
    description: service.description ?? "",
    categoryId: service.categoryId,
  };

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-ink">Edit Service</h1>
      <ServiceForm serviceId={service.id} initialValues={initialValues} />

      <div className="mt-10 max-w-2xl">
        <h2 className="font-display text-lg font-bold text-ink">Gallery</h2>
        <p className="mt-1 text-sm text-ink/60">Images shown on this service&apos;s public page.</p>
        <div className="mt-4">
          <GalleryManager
            images={service.images}
            addEndpoint={`/api/admin/services/${service.id}/images`}
            deleteEndpointBase={`/api/admin/services/${service.id}/images`}
          />
        </div>
      </div>
    </div>
  );
}
