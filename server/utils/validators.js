import { z } from "zod";

const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export const projectInputSchema = z.object({
  title: z.string().min(1).max(200),
  slug: z.string().regex(slugPattern, "Slug must be lowercase, numbers and hyphens only"),
  client: z.string().max(200).optional(),
  location: z.string().max(200).optional(),
  date: z.string().datetime().optional(),
  story: z.string().max(5000).optional(),
  problem: z.string().max(5000).optional(),
  solution: z.string().max(5000).optional(),
  categoryId: z.string().min(1),
  publishedAt: z.string().datetime().optional().nullable(),
});

export const categoryInputSchema = z.object({
  name: z.string().min(1).max(120),
  slug: z.string().regex(slugPattern, "Slug must be lowercase, numbers and hyphens only"),
});

export const serviceInputSchema = z.object({
  title: z.string().min(1).max(200),
  slug: z.string().regex(slugPattern, "Slug must be lowercase, numbers and hyphens only"),
  summary: z.string().max(500).optional(),
  description: z.string().max(5000).optional(),
  categoryId: z.string().min(1),
  publishedAt: z.string().datetime().optional().nullable(),
});

export const faqInputSchema = z.object({
  question: z.string().min(1).max(300),
  answer: z.string().min(1).max(3000),
  page: z.string().min(1).max(60).default("global"),
  sortOrder: z.number().int().default(0),
});

export const testimonialInputSchema = z.object({
  name: z.string().min(1).max(120),
  role: z.string().max(120).optional(),
  quote: z.string().min(1).max(1000),
  rating: z.number().int().min(1).max(5).default(5),
  isFeatured: z.boolean().default(false),
  mediaId: z.string().optional(),
});

export const teamMemberInputSchema = z.object({
  name: z.string().min(1).max(120),
  role: z.string().min(1).max(120),
  bio: z.string().max(1000).optional(),
  sortOrder: z.number().int().default(0),
  mediaId: z.string().optional(),
});

export const blogPostInputSchema = z.object({
  title: z.string().min(1).max(200),
  slug: z.string().regex(slugPattern, "Slug must be lowercase, numbers and hyphens only"),
  excerpt: z.string().max(500).optional(),
  content: z.string().min(1),
  categoryId: z.string().min(1),
  publishedAt: z.string().datetime().optional().nullable(),
  coverId: z.string().optional(),
});

export const mediaUpdateSchema = z.object({
  altText: z.string().max(300).optional(),
});

export const customerRegisterSchema = z.object({
  name: z.string().min(1).max(120),
  email: z.string().email(),
  phone: z.string().min(6).max(20),
  password: z.string().min(8).max(100),
});

export const customerLoginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export const customerProfileUpdateSchema = z.object({
  name: z.string().min(1).max(120),
  phone: z.string().min(6).max(20),
});

export const customerPasswordChangeSchema = z.object({
  currentPassword: z.string().min(1),
  newPassword: z.string().min(8).max(100),
});

export const furnitureTypeInputSchema = z.object({
  name: z.string().min(1).max(120),
  slug: z.string().regex(slugPattern),
});

export const materialInputSchema = z.object({
  name: z.string().min(1).max(120),
  slug: z.string().regex(slugPattern),
});

export const hardwareInputSchema = z.object({
  name: z.string().min(1).max(120),
  slug: z.string().regex(slugPattern),
  priceFrom: z.number().nonnegative(),
});

export const estimateConfigurationInputSchema = z.object({
  spaceType: z.string().min(1).max(60),
  size: z.string().max(60).optional(),
  furnitureTypeId: z.string().min(1),
  materialId: z.string().optional(),
  hardwareId: z.string().optional(),
  unitPriceMin: z.number().nonnegative(),
  unitPriceMax: z.number().nonnegative(),
  isActive: z.boolean().default(true),
});

// Site settings are stored as `{ key, value: Json }` rows — one schema per
// known key, validated before it's written so the public site never reads
// malformed JSON back out.
export const promoBarSettingSchema = z.object({
  badge: z.string().min(1).max(60),
  message: z.string().min(1).max(200),
});

export const contactInfoSettingSchema = z.object({
  whatsapp: z.string().min(6),
  phone: z.string().min(6),
  phone2: z.string().min(6).optional(),
  email: z.string().email(),
  hours: z.string().min(1).max(120),
});

export const seoDefaultsSettingSchema = z.object({
  defaultTitle: z.string().min(1).max(120),
  defaultDescription: z.string().min(1).max(300),
  ogImageUrl: z.string().url().optional(),
});

export const socialLinksSettingSchema = z.object({
  whatsapp: z.string().url().optional(),
  instagram: z.string().url().optional(),
  facebook: z.string().url().optional(),
  linkedin: z.string().url().optional(),
  x: z.string().url().optional(),
  youtube: z.string().url().optional(),
});

export const contactSchema = z.object({
  name: z.string().min(1).max(120),
  phone: z.string().min(6).max(20),
  email: z.string().email().optional(),
  message: z.string().max(2000).optional(),
});

export const estimateRequestSchema = z.object({
  name: z.string().min(1).max(120),
  phone: z.string().min(6).max(20),
  email: z.string().email().optional(),
  location: z.string().max(200).optional(),
  spaceType: z.string().min(1),
  size: z.string().min(1),
  selections: z.record(z.string(), z.unknown()).optional(),
});

export const bookingRequestSchema = z.object({
  name: z.string().min(1).max(120),
  phone: z.string().min(6).max(20),
  email: z.string().email().optional(),
  location: z.string().max(200).optional(),
  serviceType: z.string().min(1),
  preferredDate: z.string().datetime().optional(),
  preferredTime: z.string().max(50).optional(),
  description: z.string().max(2000).optional(),
});

export const damageUploadSchema = z.object({
  name: z.string().min(1).max(120),
  phone: z.string().min(6).max(20),
  email: z.string().email().optional(),
  location: z.string().max(200).optional(),
  workType: z.string().min(1),
  description: z.string().max(2000).optional(),
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

export const adminUserCreateSchema = z.object({
  name: z.string().min(1).max(120),
  email: z.string().email(),
  password: z.string().min(8).max(100),
  role: z.enum(["SUPER_ADMIN", "EDITOR"]),
});
