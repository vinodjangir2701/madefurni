import { Schema, model, ref, str, slug, link } from "./base.js";

export const FurnitureType = model("FurnitureType", new Schema({ name: str, slug }));
export const Material = model("Material", new Schema({ name: str, slug }));
export const Hardware = model("Hardware", new Schema({ name: str, slug, priceFrom: { type: Number, required: true } }));

const configSchema = new Schema(
  {
    spaceType: str,
    size: String,
    furnitureTypeId: ref("FurnitureType", true),
    materialId: ref("Material"),
    hardwareId: ref("Hardware"),
    unitPriceMin: { type: Number, required: true },
    unitPriceMax: { type: Number, required: true },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);
link(configSchema, "furnitureType", "FurnitureType", "furnitureTypeId");
link(configSchema, "material", "Material", "materialId");
link(configSchema, "hardware", "Hardware", "hardwareId");

export const EstimateConfiguration = model("EstimateConfiguration", configSchema);
