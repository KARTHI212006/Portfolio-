// Shared by middleware (edge runtime) and server code. Keep this file free of Node-only imports.
// "__Host-" cookies must be Secure, so the prefix is only used in production (HTTPS).
export const SESSION_COOKIE = process.env.NODE_ENV === "production" ? "__Host-pa_session" : "pa_session";
export const SESSION_MAX_AGE_SEC = 60 * 60 * 24 * 7; // 7 days, absolute
