// ─── Status codes shared across services, tokens, and payments ───
export const STATUS = {
  INACTIVE: 0,
  ACTIVE: 1,
  PENDING: 2,
} as const;

// ─── Service catalog IDs (mirrors backend service IDs) ───
export const SERVICE_IDS = {
  IAM: 1,
  EMAIL: 2,
  SMS: 3,
  CHATBOT: 4,
} as const;

// ─── Pagination & limit defaults ───
export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 10,
  DEFAULT_SERVICE_LIMIT: 100,
  LIMIT_INCREMENT: 100,
} as const;

// ─── Top-up / balance limits ───
export const TOP_UP = {
  MIN_AMOUNT: 10,
  MAX_AMOUNT: 10_000,
  PRESET_AMOUNTS: [20, 50, 100, 200, 500] as const,
} as const;

// ─── Auth cookie names (must match backend CookieHelper) ───
export const AUTH_COOKIES = {
  ACCESS_TOKEN: 'excleservices_access_token',
  REFRESH_TOKEN: 'excleservices_refresh_token',
  AUTH_STATUS: 'excleservices_auth_status',
  AUTH_ROLE: 'excleservices_auth_role',
  AUTH_BANNED: 'excleservices_auth_banned',
} as const;

// ─── API version string ───
export const API_VERSION = 'v1' as const;
