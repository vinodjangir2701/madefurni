import { Schema, model, str } from "./base.js";

const userSchema = new Schema(
  {
    name: str,
    email: { ...str, unique: true },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ["SUPER_ADMIN", "EDITOR"], default: "EDITOR" },
  },
  { timestamps: true }
);

const customerSchema = new Schema(
  { name: str, email: { ...str, unique: true }, phone: str, passwordHash: { type: String, required: true } },
  { timestamps: true }
);

export const User = model("User", userSchema);
export const Customer = model("Customer", customerSchema);
