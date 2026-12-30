import { getJson } from "@/utils/getJson";
export async function getPublishedServices() {
  const services = await getJson("/api/services", []);
  return services.map((s) => ({
    slug: s.slug,
    title: s.title,
    summary: s.summary ?? "See the transformation we deliver.",
  }));
}

export async function getServiceBySlug(slug) {
  const s = await getJson(`/api/services/${slug}`, null);
  return s && { title: s.title, summary: s.summary, description: s.description };
}
