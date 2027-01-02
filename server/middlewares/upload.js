import fs from "node:fs";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { fileURLToPath } from "node:url";
import multer from "multer";
import { ApiError } from "../utils/response.js";

export const UPLOAD_ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "uploads");

// extension comes from the file type, never from the client's file name
const EXT = { "image/jpeg": ".jpg", "image/png": ".png", "image/webp": ".webp" };

function uploader(folder, files) {
  const dir = path.join(UPLOAD_ROOT, folder);
  fs.mkdirSync(dir, { recursive: true });
  return multer({
    storage: multer.diskStorage({
      destination: dir,
      filename: (req, file, cb) => cb(null, `${randomUUID()}${EXT[file.mimetype]}`),
    }),
    limits: { fileSize: 10 * 1024 * 1024, files },
    fileFilter: (req, file, cb) =>
      EXT[file.mimetype] ? cb(null, true) : cb(new ApiError(400, "Only JPEG, PNG or WEBP images are allowed.")),
  });
}

export const damageUpload = uploader("damage-photos", 5);
export const mediaUpload = uploader("media", 10);
