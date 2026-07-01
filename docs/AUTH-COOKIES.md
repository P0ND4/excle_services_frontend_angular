# ExCleServices Authentication Cookie Defense Model

## Purpose

ExCleServices uses a **layered defense** for authentication cookies. Flag cookies (`excleservices_auth_status`, `excleservices_auth_role`) are intentionally **non-httpOnly** so the Angular routing guards can read them for client-side routing decisions. This document explains what an attacker can and cannot do with these cookies, and why the system remains secure.

## The Four Defense Layers

```
┌─────────────────────────────────────────────────────────────┐
│ Layer 1: Next.js Middleware (fast UX routing)               │
│   → Reads excleservices_auth_status, excleservices_auth_role              │
│   → Redirects unauthenticated → /login                      │
│   → Blocks non-admin from /admin                            │
│   → Weakness: JS-readable → XSS can forge                   │
│   → XSS Impact: forged flags pass middleware, go to Layer 2 │
├─────────────────────────────────────────────────────────────┤
│ Layer 2: JWT Middleware (server authority)                  │
│   → Validates httpOnly access_token cookie or Bearer header │
│   → Sets context.Items["UserId"]                            │
│   → Weakness: None for XSS (httpOnly = JS-invisible)        │
│   → XSS Impact: NONE — httpOnly cookies are JS-inaccessible │
├─────────────────────────────────────────────────────────────┤
│ Layer 3: AuthContext /me (client validation)                │
│   → On mount: GET /api/v1/user/me with JWT token            │
│   → 200: hydrate user state, confirm role                   │
│   → 401: clear flags + localStorage → redirect /login       │
│   → Weakness: forged role may render /admin skeleton         │
│   → XSS Impact: UI flash only — API calls rejected by L2    │
├─────────────────────────────────────────────────────────────┤
│ Layer 4: CSP Middleware (XSS prevention)                    │
│   → Content-Security-Policy: script-src 'self' on auth APIs │
│   → Report-only in dev, enforce in prod                     │
│   → Mitigates the root cause of cookie forgery (XSS)        │
└─────────────────────────────────────────────────────────────┘
```

## Why Flag Cookies Are Non-httpOnly

The Next.js middleware (`frontend/middleware.ts`) runs **server-side** but reads cookies via `request.cookies.get()`. This API requires cookies to be readable by JavaScript on the server. If the flag cookies were `httpOnly`, the middleware would not be able to detect authentication state before the page renders.

**Tradeoff**: non-httpOnly cookies are readable by JavaScript, which means an XSS attack could forge them. This is why Layers 2-4 exist.

## What XSS CAN Do with Flag Cookies

| Action | Possible? | Impact |
|--------|-----------|--------|
| Read `excleservices_auth_role` value | ✅ Yes | Attacker learns if user is admin |
| Forge `excleservices_auth_role=admin` | ✅ Yes | Attacker can add a fake admin flag |
| Access `excleservices_access_token` (httpOnly) | ❌ No | Token is JS-invisible |
| Access `excleservices_refresh_token` (httpOnly) | ❌ No | Token is JS-invisible |
| Call `/api/v1/user/me` successfully | ❌ No | Requires real JWT from Layer 2 |
| Call any protected API successfully | ❌ No | JWT middleware validates httpOnly token |
| Persist forged flags after page reload | ✅ Yes | Flags are stored in browser cookies |

## What XSS CANNOT Do with Flag Cookies

1. **Access real JWT tokens** — `excleservices_access_token` and `excleservices_refresh_token` are `httpOnly`, which means JavaScript cannot read them. This is enforced by the browser.

2. **Authorize API calls** — The backend JWT middleware (`JwtAuthenticationMiddleware.cs`) validates the httpOnly token or `Authorization: Bearer` header. Flag cookies are never checked for authorization.

3. **Bypass the `/me` verification** — When the frontend `AuthContext` mounts, it calls `GET /api/v1/user/me`. If the token is missing or invalid, the backend returns 401, and the frontend clears all authentication state (including the forged flags).

4. **Maintain access after page reload** — The attacker can forge flags, but on the next page load, the `AuthContext` calls `/me` and the forged flags are cleared.

## Accepted Risks

| Risk | Mitigation | Residual Risk |
|------|------------|---------------|
| XSS forges `excleservices_auth_role=admin` | Layer 2 (JWT) rejects API calls; Layer 3 (/me) clears on mount | Attacker briefly sees `/admin` UI skeleton (no real data) |
| Flag cookies persist after token expiry | Layer 3 (/me) detects 401 and clears flags | 1 page load with stale UI (no API data leaked) |
| Flag cookies leaked via browser extensions | SameSite=Lax limits exposure; CSP blocks inline scripts | Extensions with cookie access can read flag values |

## CSP as Primary XSS Mitigation

The `CspMiddleware` applies `Content-Security-Policy: script-src 'self'` on all `/api/v*/user/auth/*` routes:
- **Development**: `Content-Security-Policy-Report-Only` — violations are reported to `/api/v1/csp-report` but not blocked
- **Production/Staging**: `Content-Security-Policy` — browser blocks unauthorized script execution

By preventing inline script injection, CSP addresses the root cause of cookie forgery (XSS). If XSS is blocked, flag cookies cannot be forged in the first place.

## Verification

- **E2E tests** (`frontend_nextjs/e2e/authenticated.spec.ts`): flujos de routing autenticado
- **E2E tests** (`frontend_nextjs/e2e/spoofing.spec.ts`): defensa contra spoofing (middleware, mismatch flag/token, logout)

## Related Files

| File | Role |
|------|------|
| `backend/.../Middlewares/CspMiddleware.cs` | Layer 4: CSP header injection |
| `backend/.../Middlewares/JwtAuthenticationMiddleware.cs` | Layer 2: JWT token validation |
| `backend/.../Helpers/CookieHelper.cs` | Cookie factory methods (httpOnly, Secure, SameSite) |
| `backend/.../Controllers/V1/Auth/AuthController.cs` | Token stripping, cookie setting, logout clearing |
| `frontend/middleware.ts` | Layer 1: Next.js route protection via flag cookies |
