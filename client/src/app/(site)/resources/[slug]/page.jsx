import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/utils/structuredData";
import { buildMetadata } from "@/utils/seo";
import { getJson } from "@/utils/getJson";

async function getPost(slug) {
  return getJson(`/api/blog/${slug}`, null);
}

export async function generateMetadata({ params }) {
  const post = await getPost((await params).slug);
  if (!post) return {};
  return buildMetadata({
    title: post.title,
    description: post.content.slice(0, 155),
    path: `/resources/${(await params).slug}`,
  });
}

export default async function ResourceDetailPage({ params }) {
  const post = await getPost((await params).slug);
  if (!post) notFound();

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Resources", path: "/resources" },
          { name: post.title, path: `/resources/${(await params).slug}` },
        ])}
      />

      <PageHero
        title={post.title}
        imageAlt="Made Furni technician repairing a window"
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Resources", href: "/resources" },
          { label: post.title },
        ]}
      />

      <article className="mx-auto max-w-narrow px-4 py-16 lg:px-6">
        <p className="text-xs uppercase tracking-wide text-brand-red">{post.category.name}</p>
        <div className="mt-4 whitespace-pre-wrap text-sm leading-relaxed text-ink/70">
          {post.content}
        </div>
      </article>
    </>
  );
}
