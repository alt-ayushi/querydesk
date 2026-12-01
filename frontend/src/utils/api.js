/**
 * Ensures a value is an array, returning an empty array otherwise.
 * Prevents runtime TypeErrors when API error payloads are returned.
 */
export function ensureArray(value) {
  return Array.isArray(value) ? value : [];
}

/**
 * Checks an HTTP response for 401 Unauthorized and triggers session reset.
 * @returns {boolean} true if the response was 401 Unauthorized
 */
export function handleUnauthorizedResponse(res, onUnauthorized) {
  if (res && res.status === 401) {
    if (typeof onUnauthorized === 'function') {
      onUnauthorized();
    }
    return true;
  }
  return false;
}
