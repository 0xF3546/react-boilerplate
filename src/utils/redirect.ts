/**
 * Target after the login, taken from the address bar. Anyone can craft such a link, so only pages of this app are
 * allowed; everything else (other hosts, "javascript:") leads to the home page.
 */
export function getSafeRedirect(target: string | null): string {
  if (!target || !URL.canParse(target, window.location.origin)) return "/";
  const url = new URL(target, window.location.origin);
  // The full address, because a path like "//example.com" would be read as another host again
  return url.origin === window.location.origin ? url.href : "/";
}
