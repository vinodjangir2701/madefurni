import mongoose from "mongoose";

// every JSON response gets `id` (what the client uses) and hides internals
mongoose.set("toJSON", {
  virtuals: true,
  versionKey: false,
  transform: (doc, ret) => {
    delete ret._id;
    delete ret.passwordHash;
    return ret;
  },
});

export const { Schema, model } = mongoose;
export const ref = (name, required = false) => ({ type: Schema.Types.ObjectId, ref: name, required, default: null });
export const str = { type: String, required: true, trim: true };
export const slug = { type: String, required: true, unique: true };

export function link(schema, virtualName, modelName, localField, justOne = true) {
  schema.virtual(virtualName, { ref: modelName, localField, foreignField: "_id", justOne });
}
