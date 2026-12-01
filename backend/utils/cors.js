/**
 * Parses CLIENT_URL into normalized CORS origins (trimmed, no trailing slashes).
 * Falls back to '*' when CLIENT_URL is not configured.
 * @returns {string | string[]}
 */
export function getAllowedOrigins() {
  if (!process.env.CLIENT_URL) return '*';
  const origins = process.env.CLIENT_URL
    .split(',')
    .map((origin) => origin.trim().replace(/\/+$/, ''))
    .filter(Boolean);
  return origins.length > 0 ? origins : '*';
}
