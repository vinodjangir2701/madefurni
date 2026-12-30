import mongoose from "mongoose";
import multer from "multer";
import { ZodError } from "zod";
import {
  ApiError,
  sendBadRequest,
  sendUnauthorized,
  sendForbidden,
  sendNotFound,
  sendConflict,
  sendValidationError,
  sendServerError,
} from "../utils/response.js";

const byStatus = {
  400: sendBadRequest,
  401: sendUnauthorized,
  403: sendForbidden,
  404: sendNotFound,
  409: sendConflict,
};

export function errorHandler(err, req, res, next) {
  if (err instanceof ZodError) {
    const [first] = err.issues;
    const message = first ? `${first.path.join(".") || "Input"}: ${first.message}` : "Invalid input";
    return sendValidationError(res, message, err.issues);
  }
  if (err instanceof ApiError && byStatus[err.status]) return byStatus[err.status](res, err.message);
  if (err instanceof multer.MulterError) return sendBadRequest(res, err.message);
  if (err instanceof mongoose.Error.CastError || err instanceof mongoose.Error.ValidationError) {
    return sendBadRequest(res, "Invalid input");
  }
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue || {}).join(", ") || "field";
    return sendConflict(res, `A record with that ${field} already exists.`);
  }
  if (err.type === "entity.parse.failed") return sendBadRequest(res, "Invalid JSON");
  console.error(err);
  return sendServerError(res, "Something went wrong. Please try again.");
}
