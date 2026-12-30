import bcrypt from "bcryptjs";
import { User } from "../models/user.model.js";
import * as v from "../utils/validators.js";
import { orNotFound, sendSuccess, sendCreated, sendNoContent, sendBadRequest, sendUnauthorized, sendConflict } from "../utils/response.js";
import { ADMIN_COOKIE, cookieOptions, signToken } from "../utils/generateToken.js";

export const login = async (req, res) => {
  const { email, password } = v.loginSchema.parse(req.body);
  const user = await User.findOne({ email });
  if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
    return sendUnauthorized(res, "Invalid email or password.");
  }
  const token = signToken({ userId: user.id, role: user.role }, "8h");
  res.cookie(ADMIN_COOKIE, token, cookieOptions(8 * 60 * 60 * 1000));
  return sendSuccess(res, "Login successful", { id: user.id, name: user.name, email: user.email, role: user.role });
};

export const logout = (req, res) => sendNoContent(res.clearCookie(ADMIN_COOKIE), "Logged out");

export const me = (req, res) => sendSuccess(res, "Session fetched", req.user);

export const listUsers = async (req, res) =>
  sendSuccess(res, "Users fetched", await User.find().sort({ createdAt: 1 }));

export const createUser = async (req, res) => {
  const { password, ...input } = v.adminUserCreateSchema.parse(req.body);
  if (await User.findOne({ email: input.email })) return sendConflict(res, "A user with that email already exists.");
  const user = await User.create({ ...input, passwordHash: await bcrypt.hash(password, 10) });
  return sendCreated(res, "Admin user created", user);
};

export const deleteUser = async (req, res) => {
  if (req.user.userId === req.params.id) return sendBadRequest(res, "You can't delete your own account.");
  orNotFound(await User.findByIdAndDelete(req.params.id), "User");
  return sendNoContent(res, "User deleted");
};
