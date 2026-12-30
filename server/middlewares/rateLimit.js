import { sendTooManyRequests } from "../utils/response.js";

// In-memory limiter: fine for one server instance. Use Redis for more.
export function rateLimit({ windowMs, max }) {
  const hits = new Map();
  return (req, res, next) => {
    const now = Date.now();
    const recent = (hits.get(req.ip) || []).filter((t) => now - t < windowMs);
    if (recent.length >= max) return sendTooManyRequests(res);
    recent.push(now);
    hits.set(req.ip, recent);
    next();
  };
}
