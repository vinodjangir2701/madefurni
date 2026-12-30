import { Router } from "express";
import * as c from "../controllers/account.controller.js";
import { rateLimit } from "../middlewares/rateLimit.js";
import { requireCustomerAuth as auth } from "../middlewares/authProtect.js";

const router = Router();

router.post("/register", rateLimit({ windowMs: 60_000, max: 10 }), c.register);
router.post("/login", rateLimit({ windowMs: 60_000, max: 10 }), c.login);
router.post("/logout", c.logout);
router.get("/me", auth, c.me);
router.put("/me", auth, c.updateMe);
router.put("/password", auth, c.changePassword);
router.get("/bookings", auth, c.myBookings);
router.get("/estimates", auth, c.myEstimates);
router.get("/uploads", auth, c.myUploads);

export default router;
