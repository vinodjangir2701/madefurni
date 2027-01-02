import { mediaUrl } from "@/utils/media";
import { getJson } from "@/utils/getJson";
function truncate(text, length) {
  if (!text) return "";
  return text.length > length ? `${text.slice(0, length).trimEnd()}…` : text;
}


/**
 * Fetched at request time so a newly published project shows up
 * immediately. Returns an empty array (not null) on any failure — the
 * Projects page renders its own "no projects yet" state either way, so
 * there's no separate fallback dataset needed here unlike the estimator.
 */
export async function getPublishedProjects() {
  const projects = await getJson("/api/projects", []);
  return projects.map((p) => ({
    slug: p.slug,
    title: p.title,
    location: p.location ?? "Jaipur",
    image: mediaUrl(p.images?.[0]?.media?.url),
    excerpt:
      truncate(p.story, 140) || "A recent Made Furni project — view details for the full story.",
  }));
}

export async function getProjectBySlug(slug) {
  const p = await getJson(`/api/projects/${slug}`, null);
  if (!p) return null;

  return {
    title: p.title,
    client: p.client ?? "Made Furni Client",
    location: p.location,
    date: p.date ? new Date(p.date).toLocaleDateString("en-IN") : null,
    story: p.story,
    problem: p.problem,
    solution: p.solution,
  };
}
