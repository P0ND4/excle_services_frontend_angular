import { AUTH_COOKIES } from '../constants';

/**
 * Read client-side cookies (non-httpOnly flag cookies only).
 * httpOnly cookies are inaccessible from JavaScript intentionally.
 * This helper reads the auth_status flag to avoid unnecessary backend calls.
 */
export function getCookie(name: string): string | null {
  if (typeof document === "undefined") return null;

  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return parts.pop()?.split(";").shift() || null;
  return null;
}

/**
 * Check if the user is authenticated by reading the flag cookie.
 * Returns true if excleservices_auth_status=1 exists.
 * This avoids unnecessary me() calls when cookies are already gone.
 */
export function isAuthenticatedFromCookie(): boolean {
  const authStatus = getCookie(AUTH_COOKIES.AUTH_STATUS);
  return authStatus === "1";
}

export function clearAuthStatusCookie(): void {
  if (typeof document === "undefined") return;
  document.cookie = `${AUTH_COOKIES.AUTH_STATUS}=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT`;
}
