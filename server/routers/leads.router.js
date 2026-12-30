import { Router } from "express";
import { z } from "zod";
import { ContactRequest, BookingRequest, EstimateRequest, DamageUploadRequest } from "../models/lead.model.js";
import { orNotFound, sendSuccess, sendUpdated, sendNoContent } from "../utils/response.js";

const status = z.enum(["new", "contacted", "converted", "closed"]);
const ids = z.array(z.string().min(1)).min(1);

const router = Router();

function register(path, Model, populate = []) {
  router.get(`/${path}`, async (req, res) =>
    sendSuccess(res, "Leads fetched", await Model.find().populate(populate).sort({ createdAt: -1 }))
  );
  router.patch(`/${path}/bulk/status`, async (req, res) => {
    const input = z.object({ ids, status }).parse(req.body);
    const result = await Model.updateMany({ _id: { $in: input.ids } }, { status: input.status });
    return sendUpdated(res, "Status updated", { updated: result.matchedCount });
  });
  router.post(`/${path}/bulk/delete`, async (req, res) => {
    const input = z.object({ ids }).parse(req.body);
    const result = await Model.deleteMany({ _id: { $in: input.ids } });
    return sendSuccess(res, "Deleted", { deleted: result.deletedCount });
  });
  router.patch(`/${path}/:id`, async (req, res) => {
    const input = z.object({ status }).parse(req.body);
    const lead = await Model.findByIdAndUpdate(req.params.id, input, { returnDocument: "after" });
    return sendUpdated(res, "Status updated", orNotFound(lead));
  });
  router.delete(`/${path}/:id`, async (req, res) => {
    orNotFound(await Model.findByIdAndDelete(req.params.id));
    return sendNoContent(res, "Request deleted");
  });
}

register("contacts", ContactRequest);
register("bookings", BookingRequest);
register("estimates", EstimateRequest);
register("uploads", DamageUploadRequest, "images");

export default router;
