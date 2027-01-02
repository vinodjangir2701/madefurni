import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import { UPLOAD_ROOT } from "./middlewares/upload.js";
import { errorHandler } from "./middlewares/errorHandler.js";
import publicRouter from "./routers/public.router.js";
import accountRouter from "./routers/account.router.js";
import adminRouter from "./routers/admin.router.js";
import { sendSuccess, sendNotFound } from "./utils/response.js";

if (!process.env.JWT_SECRET) throw new Error("JWT_SECRET is missing in server/.env");

import dns from "node:dns";
import { connectDB } from './config/db.js';


if (process.env.DNS_SERVERS) {
  dns.setServers(process.env.DNS_SERVERS.split(","));
}


const app = express();

app.use(helmet({
  crossOriginResourcePolicy: { policy: "cross-origin" }
}));

app.use(cors({
  origin: process.env.CLIENT_URL || "http://localhost:3000",
  credentials: true
}));

app.use(express.json());
app.use(cookieParser());
// /api/uploads isliye ki live server par proxy aksar sirf /api ko Node tak bhejta hai
app.use(["/uploads", "/api/uploads"], express.static(UPLOAD_ROOT));


app.get("/api/health", (req, res) => sendSuccess(res, "Server is healthy", { status: "ok" }));   // just for check

app.use("/api/account", accountRouter);
app.use("/api/admin", adminRouter);
app.use("/api", publicRouter);

app.use("/api", (req, res) => sendNotFound(res, `Route not found: ${req.method} ${req.originalUrl}`));
app.use(errorHandler);

const port = process.env.PORT || 4000;


connectDB().then(
  () => app.listen(port, () => console.log("Server is running on port", port))
).catch((err) => {
  console.error("MongoDB Connection Error:", err.message);
  process.exit(1);
});
