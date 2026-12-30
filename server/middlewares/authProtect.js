import { ApiError } from "../utils/response.js";
import { ADMIN_COOKIE, CUSTOMER_COOKIE, verifyToken } from "../utils/generateToken.js";
import { User } from "../models/user.model.js";

const read = (req, cookie) => {
  try {
    return verifyToken(req.cookies?.[cookie]);
  } catch {
    return null;
  }
};

export function requireAuth(...roles) {
  return async (req, res, next) => {
    const session = read(req, ADMIN_COOKIE);
    // look the user up so a deleted admin loses access immediately
    const user = session?.userId ? await User.findById(session.userId) : null;
    if (!user) throw new ApiError(401, "Not authenticated.");
    if (roles.length && !roles.includes(user.role)) throw new ApiError(403, "Not authorized.");
    req.user = { userId: user.id, role: user.role };
    next();
  };
}

export function requireCustomerAuth(req, res, next) {
  const session = read(req, CUSTOMER_COOKIE);
  if (!session?.customerId) throw new ApiError(401, "Not signed in.");
  req.customer = session;
  next();
}

// guests are allowed; a signed-in customer gets linked to the submission
export function attachCustomerIfPresent(req, res, next) {
  const session = read(req, CUSTOMER_COOKIE);
  if (session?.customerId) req.customer = session;
  next();
}
