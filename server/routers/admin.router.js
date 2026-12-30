import { Router } from "express";
import { z } from "zod";
import * as auth from "../controllers/auth.controller.js";
import * as admin from "../controllers/admin.controller.js";
import leadsRouter from "./leads.router.js";
import { crudRouter } from "../utils/crud.js";
import * as v from "../utils/validators.js";
import { ApiError, orNotFound, sendSuccess, sendCreated, sendNoContent } from "../utils/response.js";
import { requireAuth } from "../middlewares/authProtect.js";
import { rateLimit } from "../middlewares/rateLimit.js";
import { mediaUpload } from "../middlewares/upload.js";
import * as content from "../models/content.model.js";
import * as est from "../models/estimator.model.js";
import { getSettings } from "../controllers/public.controller.js";

const router = Router();

router.post("/auth/login", rateLimit({ windowMs: 60_000, max: 5 }), auth.login);
router.post("/auth/logout", auth.logout);
router.get("/auth/me", requireAuth(), auth.me);

// everything below needs a logged-in admin
router.use(requireAuth("SUPER_ADMIN", "EDITOR"));

router.get("/dashboard", admin.dashboard);
router.get("/customers", admin.listCustomers);
router.use("/leads", leadsRouter);

router.get("/users", requireAuth("SUPER_ADMIN"), auth.listUsers);
router.post("/users", requireAuth("SUPER_ADMIN"), auth.createUser);
router.delete("/users/:id", requireAuth("SUPER_ADMIN"), auth.deleteUser);

router.get("/settings", getSettings);
router.put("/settings/:key", admin.updateSetting);

router.get("/media", admin.listMedia);
router.post("/media", mediaUpload.array("files", 10), admin.uploadMedia);
router.put("/media/:id", admin.updateMedia);
router.delete("/media/:id", admin.deleteMedia);

const categories = (Category) => (r) => {
  r.get("/categories", async (req, res) => sendSuccess(res, "Categories fetched", await Category.find().sort({ name: 1 })));
  r.post("/categories", async (req, res) => sendCreated(res, "Category created", await Category.create(v.categoryInputSchema.parse(req.body))));
};

// project / service: categories + gallery images
const gallery = (Model, Category, imageSchema) => (r) => {
  categories(Category)(r);
  r.post("/:id/images", async (req, res) => {
    const input = imageSchema.parse(req.body);
    const doc = orNotFound(await Model.findById(req.params.id));
    doc.images.push(input);
    await doc.save();
    await doc.populate("images.media");
    return sendCreated(res, "Image added", doc.images.at(-1));
  });
  r.delete("/:id/images/:imageId", async (req, res) => {
    const doc = orNotFound(await Model.findById(req.params.id));
    doc.images = doc.images.filter((image) => image.id !== req.params.imageId);
    await doc.save();
    return sendNoContent(res, "Image removed");
  });
};

const populate = ["category", "images.media"];
router.use("/projects", crudRouter({
  Model: content.Project, schema: v.projectInputSchema, populate, name: "Project", softDelete: true, publishable: true,
  extend: gallery(content.Project, content.ProjectCategory, z.object({ mediaId: z.string().min(1), stage: z.enum(["before", "after", "gallery"]) })),
}));
router.use("/services", crudRouter({
  Model: content.Service, schema: v.serviceInputSchema, populate, name: "Service", softDelete: true, publishable: true,
  extend: gallery(content.Service, content.ServiceCategory, z.object({ mediaId: z.string().min(1) })),
}));
router.use("/blog", crudRouter({
  Model: content.BlogPost, schema: v.blogPostInputSchema, populate: ["category", "cover"], name: "Blog post", publishable: true,
  extend: categories(content.BlogCategory),
}));
router.use("/faqs", crudRouter({ Model: content.Faq, schema: v.faqInputSchema, sort: { page: 1, sortOrder: 1 }, name: "FAQ" }));
router.use("/testimonials", crudRouter({ Model: content.Testimonial, schema: v.testimonialInputSchema, populate: ["media"], name: "Testimonial" }));
router.use("/team", crudRouter({ Model: content.TeamMember, schema: v.teamMemberInputSchema, populate: ["media"], sort: { sortOrder: 1 }, name: "Team member" }));

// estimator: don't delete something a price configuration still uses
const inUse = (field) => async (id) => {
  if (await est.EstimateConfiguration.exists({ [field]: id })) {
    throw new ApiError(409, "This item is still in use elsewhere and can't be deleted.");
  }
};
router.use("/estimator/furniture-types", crudRouter({ Model: est.FurnitureType, schema: v.furnitureTypeInputSchema, sort: { name: 1 }, beforeDelete: inUse("furnitureTypeId") }));
router.use("/estimator/materials", crudRouter({ Model: est.Material, schema: v.materialInputSchema, sort: { name: 1 }, beforeDelete: inUse("materialId") }));
router.use("/estimator/hardware", crudRouter({ Model: est.Hardware, schema: v.hardwareInputSchema, sort: { name: 1 }, beforeDelete: inUse("hardwareId") }));
router.use("/estimator/configurations", crudRouter({
  Model: est.EstimateConfiguration,
  schema: v.estimateConfigurationInputSchema.refine((c) => c.unitPriceMax >= c.unitPriceMin, "Max price must be greater than or equal to min price."),
  populate: ["furnitureType", "material", "hardware"],
}));

export default router;
