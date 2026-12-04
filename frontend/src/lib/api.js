/**
 * Base URL of the Express/Mongo Q&A API. In production it comes from VITE_BACKEND_URL; in
 * development an empty base falls through to Vite's /api proxy.
 */
const BASE = (import.meta.env.VITE_BACKEND_URL ?? "").replace(/\/$/, "");

export const questionsUrl = () => `${BASE}/api/questions`;
export const replyUrl = (id) => `${BASE}/api/questions/reply/${encodeURIComponent(id)}`;
