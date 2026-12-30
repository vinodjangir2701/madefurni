import { Schema, model, ref, str, link } from "./base.js";

const common = {
  name: str,
  phone: str,
  email: String,
  status: { type: String, enum: ["new", "contacted", "converted", "closed"], default: "new" },
};
const options = { timestamps: true, minimize: false };

export const ContactRequest = model("ContactRequest", new Schema({ ...common, message: String }, options));

export const BookingRequest = model(
  "BookingRequest",
  new Schema(
    { ...common, location: String, serviceType: str, preferredDate: Date, preferredTime: String, description: String, customerId: ref("Customer") },
    options
  )
);

export const EstimateRequest = model(
  "EstimateRequest",
  new Schema(
    { ...common, location: String, spaceType: str, size: String, selections: Schema.Types.Mixed, estimatedMin: Number, estimatedMax: Number, customerId: ref("Customer") },
    options
  )
);

const damageSchema = new Schema(
  { ...common, location: String, workType: str, description: String, imageIds: [{ type: Schema.Types.ObjectId, ref: "Media" }], customerId: ref("Customer") },
  options
);
link(damageSchema, "images", "Media", "imageIds", false);
export const DamageUploadRequest = model("DamageUploadRequest", damageSchema);
