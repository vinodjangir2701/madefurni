import fs from "node:fs/promises";
import path from "node:path";
import { UPLOAD_ROOT } from "../middlewares/upload.js";
import { Customer } from "../models/user.model.js";
import { Media, Project, Service, BlogPost, Testimonial, TeamMember, SiteSetting } from "../models/content.model.js";
import { ContactRequest, BookingRequest, EstimateRequest, DamageUploadRequest } from "../models/lead.model.js";
import * as v from "../utils/validators.js";
import { orNotFound, sendSuccess, sendCreated, sendUpdated, sendNoContent, sendBadRequest, sendConflict } from "../utils/response.js";

export const dashboard = async (req, res) => {
  const [contacts, bookings, estimates, damageUploads, customers, projects, services] = await Promise.all([
    ContactRequest.countDocuments(),
    BookingRequest.countDocuments(),
    EstimateRequest.countDocuments(),
    DamageUploadRequest.countDocuments(),
    Customer.countDocuments(),
    Project.countDocuments({ deletedAt: null }),
    Service.countDocuments({ deletedAt: null }),
  ]);
  return sendSuccess(res, "Dashboard fetched", { contacts, bookings, estimates, damageUploads, customers, projects, services });
};

export const listCustomers = async (req, res) => {
  const customers = await Customer.find().sort({ createdAt: -1 });
  const withCounts = await Promise.all(
      customers.map(async (c) => {
        const by = { customerId: c._id };
        const [bookingRequests, estimateRequests, damageUploads] = await Promise.all([
          BookingRequest.countDocuments(by),
          EstimateRequest.countDocuments(by),
          DamageUploadRequest.countDocuments(by),
        ]);
        return { ...c.toJSON(), _count: { bookingRequests, estimateRequests, damageUploads } };
      })
  );
  return sendSuccess(res, "Customers fetched", withCounts);
};

export const updateSetting = async (req, res) => {
  const schemas = {
    promoBar: v.promoBarSettingSchema,
    contactInfo: v.contactInfoSettingSchema,
    socialLinks: v.socialLinksSettingSchema,
    seoDefaults: v.seoDefaultsSettingSchema,
  };
  const { key } = req.params;
  if (!Object.hasOwn(schemas, key)) return sendBadRequest(res, `Unknown setting key: ${key}`);
  const value = schemas[key].parse(req.body);
  const setting = await SiteSetting.findOneAndUpdate({ key }, { value }, { upsert: true, returnDocument: "after" });
  return sendUpdated(res, "Setting saved", setting);
};

// ---------- media library ----------
// Har media kahan laga hai: { mediaId: ["Project: Title", ...] }
const findUsage = async (ids) => {
  const usage = new Map(ids.map((id) => [String(id), []]));
  const add = (mediaId, label) => usage.get(String(mediaId))?.push(label);

  const [projects, services, posts, testimonials, team, uploads] = await Promise.all([
    Project.find({ "images.mediaId": { $in: ids } }).lean(),
    Service.find({ "images.mediaId": { $in: ids } }).lean(),
    BlogPost.find({ coverId: { $in: ids } }).lean(),
    Testimonial.find({ mediaId: { $in: ids } }).lean(),
    TeamMember.find({ mediaId: { $in: ids } }).lean(),
    DamageUploadRequest.find({ imageIds: { $in: ids } }).lean(),
  ]);

  const label = (type, doc) => `${type}: ${doc.title ?? doc.name}${doc.deletedAt ? " (deleted)" : ""}`;
  for (const p of projects) for (const i of p.images) add(i.mediaId, label("Project", p));
  for (const s of services) for (const i of s.images) add(i.mediaId, label("Service", s));
  for (const b of posts) add(b.coverId, label("Blog", b));
  for (const t of testimonials) add(t.mediaId, label("Testimonial", t));
  for (const m of team) add(m.mediaId, label("Team", m));
  for (const u of uploads) for (const id of u.imageIds) add(id, label("Customer upload", u));
  return usage;
};

export const listMedia = async (req, res) => {
  const page = Math.max(1, Number(req.query.page) || 1);
  const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 24));
  const found = await Media.find().sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit + 1);
  const pageItems = found.slice(0, limit);
  const usage = await findUsage(pageItems.map((m) => m._id));
  const items = pageItems.map((m) => ({ ...m.toJSON(), usedIn: [...new Set(usage.get(String(m._id)))] }));
  return sendSuccess(res, "Media fetched", { items, page, hasMore: found.length > limit });
};

export const uploadMedia = async (req, res) => {

  if (!req.files?.length) return sendBadRequest(res, "At least one file is required.");
  const media = await Media.insertMany(req.files.map((f) => ({ url: `/uploads/media/${f.filename}` })));
  return sendCreated(res, "Files uploaded", media);
};

export const updateMedia = async (req, res) => {
  const input = v.mediaUpdateSchema.parse(req.body);
  const media = await Media.findByIdAndUpdate(req.params.id, input, { returnDocument: "after" });
  return sendUpdated(res, "Media updated", orNotFound(media, "Media"));
};

// ?force=true : har jagah se hata kar delete karta hai
export const deleteMedia = async (req, res) => {
  const media = orNotFound(await Media.findById(req.params.id), "Media");
  const id = media._id;
  const usedIn = (await findUsage([id])).get(String(id));

  if (usedIn.length) {
    if (req.query.force !== "true") {
      return sendConflict(res, `This image is used in ${usedIn.join(", ")}.`);
    }
    await Promise.all([
      Project.updateMany({ "images.mediaId": id }, { $pull: { images: { mediaId: id } } }),
      Service.updateMany({ "images.mediaId": id }, { $pull: { images: { mediaId: id } } }),
      BlogPost.updateMany({ coverId: id }, { $unset: { coverId: 1 } }),
      Testimonial.updateMany({ mediaId: id }, { $unset: { mediaId: 1 } }),
      TeamMember.updateMany({ mediaId: id }, { $unset: { mediaId: 1 } }),
      DamageUploadRequest.updateMany({ imageIds: id }, { $pull: { imageIds: id } }),
    ]);
  }

  await media.deleteOne();
  // Disk se bhi file hatayein (sirf uploads folder ke andar)
  if (media.url?.startsWith("/uploads/")) {
    const file = path.resolve(UPLOAD_ROOT, media.url.slice("/uploads/".length));
    if (file.startsWith(UPLOAD_ROOT + path.sep)) await fs.rm(file, { force: true });
  }
  return sendNoContent(res, "Media deleted");
};
