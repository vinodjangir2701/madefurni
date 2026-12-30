import { Router } from "express";
import * as c from "../controllers/public.controller.js";
import { rateLimit } from "../middlewares/rateLimit.js";
import { attachCustomerIfPresent } from "../middlewares/authProtect.js";
import { damageUpload } from "../middlewares/upload.js";

const router = Router();
const limit = () => rateLimit({ windowMs: 60_000, max: 10 });

router.post("/contact", limit(), c.createContact);
router.post("/bookings", limit(), attachCustomerIfPresent, c.createBooking);
router.post("/estimates", limit(), attachCustomerIfPresent, c.createEstimate);
router.post("/damage-uploads", limit(), attachCustomerIfPresent, damageUpload.array("photos", 5), c.createDamageUpload);

router.get("/settings", c.getSettings);
router.get("/estimator/config", c.estimatorConfig);
router.get("/projects", c.projects.list);
router.get("/projects/:slug", c.projects.bySlug);
router.get("/services", c.services.list);
router.get("/services/:slug", c.services.bySlug);
router.get("/blog", c.listPosts);
router.get("/blog/:slug", c.getPost);
router.get("/faqs", c.listFaqs);
router.get("/team", c.listTeam);
router.get("/testimonials", c.listTestimonials);

export default router;
