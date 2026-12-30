import { SITE_URL } from "@/utils/seo";
import { getJson } from "@/utils/getJson";

const STATIC_ROUTES = [
  "",
  "/about",
  "/contact",
  "/services",
  "/projects",
  "/estimate",
  "/book-carpenter",
  "/upload-damage-photo",
  "/faq",
  "/reviews",
  "/process",
  "/team",
  "/careers",
  "/resources",
  "/privacy-policy",
  "/terms",
  "/cookie-policy",
];

async function fetchSlugs(path) {
  const rows = await getJson(path, []);
  return rows.map((r) => r.slug);
}

export default async function sitemap() {
  const [projectSlugs, serviceSlugs, blogSlugs] = await Promise.all([
    fetchSlugs("/api/projects"),
    fetchSlugs("/api/services"),
    fetchSlugs("/api/blog"),
  ]);

  const staticEntries = STATIC_ROUTES.map((path) => ({
    url: `${SITE_URL}${path}`,
    changeFrequency: path === "" ? "daily" : "weekly",
    priority: path === "" ? 1 : 0.7,
  }));

  const projectEntries = projectSlugs.map((slug) => ({
    url: `${SITE_URL}/projects/${slug}`,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const serviceEntries = serviceSlugs.map((slug) => ({
    url: `${SITE_URL}/services/${slug}`,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const blogEntries = blogSlugs.map((slug) => ({
    url: `${SITE_URL}/resources/${slug}`,
    changeFrequency: "monthly",
    priority: 0.5,
  }));

  return [...staticEntries, ...projectEntries, ...serviceEntries, ...blogEntries];
}
