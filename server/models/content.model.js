import { Schema, model, ref, str, slug, link } from "./base.js";

const category = () => new Schema({ name: str, slug });
export const ProjectCategory = model("ProjectCategory", category());
export const ServiceCategory = model("ServiceCategory", category());
export const BlogCategory = model("BlogCategory", category());

export const Media = model("Media", new Schema({ url: str, altText: String, width: Number, height: Number }, { timestamps: true }));

// gallery images live inside the project / service document
function galleryImage(withStage) {
  const schema = new Schema({
    mediaId: ref("Media", true),
    ...(withStage ? { stage: { type: String, enum: ["before", "after", "gallery"], default: "gallery" } } : {}),
    sortOrder: { type: Number, default: 0 },
  });
  link(schema, "media", "Media", "mediaId");
  return schema;
}

function withCategory(fields, modelName) {
  const schema = new Schema({ title: str, slug, categoryId: ref(modelName, true), publishedAt: { type: Date, default: null }, ...fields }, { timestamps: true });
  link(schema, "category", modelName, "categoryId");
  return schema;
}

const projectSchema = withCategory(
  { client: String, location: String, date: Date, story: String, problem: String, solution: String, images: [galleryImage(true)], deletedAt: { type: Date, default: null } },
  "ProjectCategory"
);
const serviceSchema = withCategory(
  { summary: String, description: String, images: [galleryImage(false)], deletedAt: { type: Date, default: null } },
  "ServiceCategory"
);
const blogSchema = withCategory({ excerpt: String, content: str, coverId: ref("Media") }, "BlogCategory");
link(blogSchema, "cover", "Media", "coverId");

export const Project = model("Project", projectSchema);
export const Service = model("Service", serviceSchema);
export const BlogPost = model("BlogPost", blogSchema);

const testimonialSchema = new Schema(
  { name: str, role: String, quote: str, rating: { type: Number, default: 5 }, mediaId: ref("Media"), isFeatured: { type: Boolean, default: false } },
  { timestamps: true }
);
link(testimonialSchema, "media", "Media", "mediaId");
export const Testimonial = model("Testimonial", testimonialSchema);

const teamSchema = new Schema({ name: str, role: str, bio: String, mediaId: ref("Media"), sortOrder: { type: Number, default: 0 } });
link(teamSchema, "media", "Media", "mediaId");
export const TeamMember = model("TeamMember", teamSchema);

export const Faq = model("Faq", new Schema({ question: str, answer: str, page: { type: String, default: "global" }, sortOrder: { type: Number, default: 0 } }));

export const SiteSetting = model("SiteSetting", new Schema({ key: { ...str, unique: true }, value: Schema.Types.Mixed }, { minimize: false }));
