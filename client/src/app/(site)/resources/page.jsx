import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/utils/structuredData";
import { buildMetadata } from "@/utils/seo";
import { getJson } from "@/utils/getJson";

export const metadata = buildMetadata({
  title: "Resources",
  description: "Tips and guides on furniture care, restoration, and home upgrades from Made Furni.",
  path: "/resources",
});

async function getPosts() {
  return getJson("/api/blog", []);
}

export default async function ResourcesPage() {
  const posts = await getPosts();

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Resources", path: "/resources" },
        ])}
      />

      <PageHero
        title="Resources"
        imageAlt="Made Furni technician repairing a window"
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Resources", href: "/resources" },
        ]}
      />

      <section className="mx-auto max-w-content px-4 py-16 lg:px-6">
        {posts.length === 0 ? (
          <p className="text-sm text-ink/50">No articles published yet — check back soon.</p>
        ) : (
          <div className="grid gap-6 md:grid-cols-3">
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={`/resources/${post.slug}`}
                className="block rounded-lg border border-ink/10 bg-white p-5 hover:border-brand-red/40"
              >
                <p className="text-xs uppercase tracking-wide text-brand-red">
                  {post.category.name}
                </p>
                <h2 className="mt-2 font-display text-lg font-bold text-ink">{post.title}</h2>
                {post.excerpt && <p className="mt-2 text-sm text-ink/60">{post.excerpt}</p>}
              </Link>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
