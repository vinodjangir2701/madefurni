import jwt from "jsonwebtoken";

export const ADMIN_COOKIE = "made_furni_session";
export const CUSTOMER_COOKIE = "made_furni_customer_session";

export const signToken = (payload, expiresIn) => jwt.sign(payload, process.env.JWT_SECRET, { expiresIn });
export const verifyToken = (token) => jwt.verify(token, process.env.JWT_SECRET);

export const cookieOptions = (maxAge) => ({
  httpOnly: true,
  secure: false,                              //process.env.NODE_ENV === "production"
  // domain: ".vninepik.com",
  // path: "/",              
  sameSite: "lax",
  maxAge,
});



