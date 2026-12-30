import { notFound } from "next/navigation";
import { adminFetch } from "@/api/adminFetch";
import { BlogPostForm } from "../BlogPostForm";

export default async function EditBlogPostPage({ params }) {
  const post = await adminFetch(`/api/admin/blog/${(await params).id}`);
  if (!post) notFound();

  const initialValues = {
    title: post.title,
    slug: post.slug,
    excerpt: post.excerpt ?? "",
    content: post.content,
    categoryId: post.categoryId,
    coverId: post.coverId,
  };

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-ink">Edit Post</h1>
      <BlogPostForm postId={post.id} initialValues={initialValues} />
    </div>
  );
}
