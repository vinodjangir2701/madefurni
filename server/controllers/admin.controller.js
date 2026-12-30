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
export const listMedia = async (req, res) => {
  const page = Math.max(1, Number(req.query.page) || 1);
  const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 24));
  const items = await Media.find().sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit + 1);
  return sendSuccess(res, "Media fetched", { items: items.slice(0, limit), page, hasMore: items.length > limit });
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

export const deleteMedia = async (req, res) => {
  const id = req.params.id;
  const used = await Promise.all([
    Project.exists({ "images.mediaId": id }),
    Service.exists({ "images.mediaId": id }),
    BlogPost.exists({ coverId: id }),
    Testimonial.exists({ mediaId: id }),
    TeamMember.exists({ mediaId: id }),
    DamageUploadRequest.exists({ imageIds: id }),
  ]);
  if (used.some(Boolean)) return sendConflict(res, "This item is still in use elsewhere and can't be deleted.");
  orNotFound(await Media.findByIdAndDelete(id), "Media");
  return sendNoContent(res, "Media deleted");
};
