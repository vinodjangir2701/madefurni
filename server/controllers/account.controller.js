import bcrypt from "bcryptjs";
import { Customer } from "../models/user.model.js";
import { BookingRequest, EstimateRequest, DamageUploadRequest } from "../models/lead.model.js";
import * as v from "../utils/validators.js";
import { orNotFound, sendSuccess, sendCreated, sendUpdated, sendNoContent, sendBadRequest, sendUnauthorized, sendConflict } from "../utils/response.js";
import { CUSTOMER_COOKIE, cookieOptions, signToken } from "../utils/generateToken.js";

const DAYS_30 = 30 * 24 * 60 * 60 * 1000;

const startSession = (res, customer) =>
  res.cookie(CUSTOMER_COOKIE, signToken({ customerId: customer.id }, "30d"), cookieOptions(DAYS_30));

const brief = (c) => ({ id: c.id, name: c.name, email: c.email });

export const register = async (req, res) => {
  const { password, ...input } = v.customerRegisterSchema.parse(req.body);
  if (await Customer.findOne({ email: input.email })) return sendConflict(res, "An account with that email already exists.");
  const customer = await Customer.create({ ...input, passwordHash: await bcrypt.hash(password, 10) });
  startSession(res, customer);
  return sendCreated(res, "Account created", brief(customer));
};

export const login = async (req, res) => {
  const { email, password } = v.customerLoginSchema.parse(req.body);
  const customer = await Customer.findOne({ email });
  if (!customer || !(await bcrypt.compare(password, customer.passwordHash))) {
    return sendUnauthorized(res, "Invalid email or password.");
  }
  startSession(res, customer);
  return sendSuccess(res, "Login successful", brief(customer));
};

export const logout = (req, res) => sendNoContent(res.clearCookie(CUSTOMER_COOKIE), "Logged out");

export const me = async (req, res) =>
  sendSuccess(res, "Account fetched", orNotFound(await Customer.findById(req.customer.customerId), "Account"));

export const updateMe = async (req, res) => {
  const input = v.customerProfileUpdateSchema.parse(req.body);
  const customer = await Customer.findByIdAndUpdate(req.customer.customerId, input, { returnDocument: "after" });
  return sendUpdated(res, "Profile updated", orNotFound(customer, "Account"));
};

export const changePassword = async (req, res) => {
  const input = v.customerPasswordChangeSchema.parse(req.body);
  const customer = orNotFound(await Customer.findById(req.customer.customerId), "Account");
  if (!(await bcrypt.compare(input.currentPassword, customer.passwordHash))) {
    return sendBadRequest(res, "Current password is incorrect.");
  }
  customer.passwordHash = await bcrypt.hash(input.newPassword, 10);
  await customer.save();
  return sendUpdated(res, "Password updated");
};

const mine = (Model, populate) => async (req, res) => {
  const query = Model.find({ customerId: req.customer.customerId }).sort({ createdAt: -1 });
  return sendSuccess(res, "History fetched", await (populate ? query.populate(populate) : query));
};

export const myBookings = mine(BookingRequest);
export const myEstimates = mine(EstimateRequest);
export const myUploads = mine(DamageUploadRequest, "images");
