const API = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000").replace(/\/+$/, "");

/** Database me "/uploads/..." save hota hai; ye use browser ke liye poora URL banata hai. */
export function mediaUrl(url) {
  if (!url) return undefined;
  if (/^https?:\/\//.test(url)) return url;
  return url.startsWith("/uploads/") ? `${API}/api${url}` : url;
}
