import { Project, Service, BlogPost, Faq, TeamMember, Testimonial, SiteSetting, Media } from "../models/content.model.js";
import { FurnitureType, Material, Hardware, EstimateConfiguration } from "../models/estimator.model.js";
import { ContactRequest, BookingRequest, EstimateRequest, DamageUploadRequest } from "../models/lead.model.js";
import * as v from "../utils/validators.js";
import { orNotFound, sendSuccess, sendCreated, sendBadRequest } from "../utils/response.js";
import { lookupEstimate } from "../utils/estimateTable.js";

const live = { deletedAt: null, publishedAt: { $ne: null } };
const populate = ["category", "images.media"];

export const listPublished = (Model, name) => ({
  list: async (req, res) =>
    sendSuccess(res, `${name}s fetched`, await Model.find(live).populate(populate).sort({ publishedAt: -1 })),
  bySlug: async (req, res) =>
    sendSuccess(res, `${name} fetched`, orNotFound(await Model.findOne({ ...live, slug: String(req.params.slug) }).populate(populate), name)),
});

export const projects = listPublished(Project, "Project");
export const services = listPublished(Service, "Service");

export const listPosts = async (req, res) =>
  sendSuccess(res, "Posts fetched", await BlogPost.find({ publishedAt: { $ne: null } }).populate(["category", "cover"]).sort({ publishedAt: -1 }));

export const getPost = async (req, res) =>
  sendSuccess(
    res,
    "Post fetched",
    orNotFound(
      await BlogPost.findOne({ slug: String(req.params.slug), publishedAt: { $ne: null } }).populate(["category", "cover"]),
      "Post"
    )
  );

export const listFaqs = async (req, res) => {
  const filter = typeof req.query.page === "string" ? { page: req.query.page } : {};
  return sendSuccess(res, "FAQs fetched", await Faq.find(filter).sort({ page: 1, sortOrder: 1 }));
};

export const listTeam = async (req, res) =>
  sendSuccess(res, "Team fetched", await TeamMember.find().populate("media").sort({ sortOrder: 1 }));

export const listTestimonials = async (req, res) =>
  sendSuccess(res, "Testimonials fetched", await Testimonial.find().populate("media").sort({ isFeatured: -1, createdAt: -1 }));

export const getSettings = async (req, res) => {
  const rows = await SiteSetting.find();
  return sendSuccess(res, "Settings fetched", Object.fromEntries(rows.map((r) => [r.key, r.value])));
};

export const estimatorConfig = async (req, res) => {
  const [furnitureTypes, materials, hardware, configurations] = await Promise.all([
    FurnitureType.find().sort({ name: 1 }),
    Material.find().sort({ name: 1 }),
    Hardware.find().sort({ name: 1 }),
    EstimateConfiguration.find({ isActive: true }),
  ]);
  return sendSuccess(res, "Estimator config fetched", { furnitureTypes, materials, hardware, configurations });
};

// ---------- lead forms ----------
export const createContact = async (req, res) => {
  const lead = await ContactRequest.create(v.contactSchema.parse(req.body));
  return sendCreated(res, "Request received", { status: "received", requestId: lead.id });
};

export const createBooking = async (req, res) => {
  const lead = await BookingRequest.create({
    ...v.bookingRequestSchema.parse(req.body),
    customerId: req.customer?.customerId,
  });
  return sendCreated(res, "Request received", { status: "received", requestId: lead.id });
};

export const createEstimate = async (req, res) => {
  const input = v.estimateRequestSchema.parse(req.body);
  // admin prices from the database first, built-in table only as fallback
  const config = await EstimateConfiguration.findOne({ isActive: true, spaceType: input.spaceType, size: input.size });
  const range = config
    ? { min: config.unitPriceMin, max: config.unitPriceMax }
    : lookupEstimate(input.spaceType, input.size);
  if (!range) return sendBadRequest(res, `No pricing configured for ${input.spaceType} / ${input.size}`);

  const lead = await EstimateRequest.create({
    ...input,
    selections: input.selections ?? {},
    estimatedMin: range.min,
    estimatedMax: range.max,
    customerId: req.customer?.customerId,
  });
  return sendCreated(res, "Request received", { status: "received", estimate: range, requestId: lead.id });
};

export const createDamageUpload = async (req, res) => {
  const input = v.damageUploadSchema.parse(req.body);
  if (!req.files?.length) return sendBadRequest(res, "At least one photo is required.");
  const media = await Media.insertMany(req.files.map((f) => ({ url: `/uploads/damage-photos/${f.filename}` })));
  const lead = await DamageUploadRequest.create({
    ...input,
    imageIds: media.map((m) => m._id),
    customerId: req.customer?.customerId,
  });
  return sendCreated(res, "Request received", { status: "received", requestId: lead.id });
};
