// Build ISO UTC strings from local calendar dates (avoids timezone drift)
const toUtcIso = (date: Date, endOfDay = false) => {
  const y = date.getFullYear();
  const m = date.getMonth();
  const d = date.getDate();
  return endOfDay
    ? new Date(Date.UTC(y, m, d, 23, 59, 59, 999)).toISOString()
    : new Date(Date.UTC(y, m, d, 0, 0, 0, 0)).toISOString();
};

/**
 * Get date range for the current month (UTC ISO)
 */
export function getCurrentMonthDateRange(): { from: string; to: string } {
  const now = new Date();
  const firstDay = new Date(now.getFullYear(), now.getMonth(), 1);
  const lastDay = new Date(now.getFullYear(), now.getMonth() + 1, 0);

  const from = toUtcIso(firstDay);
  const to = toUtcIso(lastDay, true);

  return { from, to };
}

/**
 * Get date range for the current week (Monday to Sunday) (UTC ISO)
 */
export function getCurrentWeekDateRange(): { from: string; to: string } {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const dayOfWeek = today.getDay();
  const deltaToMonday = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;

  const monday = new Date(today);
  monday.setDate(today.getDate() + deltaToMonday);

  const sunday = new Date(monday);
  sunday.setDate(monday.getDate() + 6);

  const from = toUtcIso(monday);
  const to = toUtcIso(sunday, true);

  return { from, to };
}

/**
 * Get date range for today (UTC ISO)
 */
export function getTodayDateRange(): { from: string; to: string } {
  const today = new Date();
  const localDay = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  return { from: toUtcIso(localDay), to: toUtcIso(localDay, true) };
}

/**
 * Get date range based on period type
 */
export function getDateRangeByPeriod(period: "monthly" | "weekly" | "daily"): { from: string; to: string } {
  switch (period) {
    case "monthly":
      return getCurrentMonthDateRange();
    case "weekly":
      return getCurrentWeekDateRange();
    case "daily":
      return getTodayDateRange();
    default:
      return getCurrentMonthDateRange();
  }
}
