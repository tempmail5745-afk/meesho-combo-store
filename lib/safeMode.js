/**
 * Returns true when `?mode=safe` is present in the current URL query string.
 */
export function isSafeMode() {
  if (typeof window === 'undefined') return false;
  try {
    const params = new URLSearchParams(window.location.search);
    return params.get('mode') === 'safe';
  } catch {
    return false;
  }
}
