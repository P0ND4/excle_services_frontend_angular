/**
 * Format a monetary value.
 * - Values < 1000: full 5 decimal places (shows micro-transaction precision)
 * - Values >= 1000: abbreviated (k / M) with 2 decimal places (readable at scale)
 */
export function formatMoney(value: number): string {
  if (value >= 1_000_000)
    return `$${(value / 1_000_000).toLocaleString("es-CO", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}M`;
  if (value >= 1_000)
    return `$${(value / 1_000).toLocaleString("es-CO", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}k`;
  return `$${value.toLocaleString("es-CO", { minimumFractionDigits: 5 })}`;
}

/** Compact variant for chart axis labels — no decimal noise. */
export function formatMoneyAxis(value: number): string {
  if (value >= 1_000_000) return `$${(value / 1_000_000).toFixed(1)}M`;
  if (value >= 1_000) return `$${(value / 1_000).toFixed(1)}k`;
  if (value >= 0.001) return `$${value.toFixed(4)}`;
  return `$${value.toFixed(5)}`;
}
