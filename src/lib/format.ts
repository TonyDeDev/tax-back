export type NumericInput = number | string;

function toNumber(value: NumericInput): number {
  return typeof value === "number" ? value : Number(value);
}

/**
 * What stands in for an amount while amounts are hidden. The sign goes too: a bare "+" would still
 * say whether a position is up, which is most of what someone reading over your shoulder wants.
 */
export const MASKED_MONEY = "••••";

/** Display only. Tax math is never done in the browser, so converting a saved decimal string to a number here is safe. */
export function formatMoney(
  value: NumericInput,
  currency = "CAD",
  opts: { signed?: boolean; hidden?: boolean } = {},
): string {
  if (opts.hidden) return MASKED_MONEY;
  const n = toNumber(value);
  const text = new Intl.NumberFormat("en-CA", {
    style: "currency",
    currency,
    signDisplay: opts.signed ? "exceptZero" : "auto",
  }).format(n);
  return text;
}

export function formatQuantity(value: NumericInput, maxFractionDigits = 4): string {
  return new Intl.NumberFormat("en-CA", { maximumFractionDigits: maxFractionDigits }).format(toNumber(value));
}

/** `value` is a fraction: 0.5 becomes "50%". */
export function formatPercent(value: NumericInput, fractionDigits = 1): string {
  return new Intl.NumberFormat("en-CA", {
    style: "percent",
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  }).format(toNumber(value));
}

/** Format a YYYY-MM-DD string without time zone drift. */
export function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return new Intl.DateTimeFormat("en-CA", { dateStyle: "medium", timeZone: "UTC" }).format(
    new Date(Date.UTC(y ?? 1970, (m ?? 1) - 1, d ?? 1)),
  );
}

/** "March 4, 2025": the way CRA writes dates on the schedules, for labels that mirror a form line. */
export function formatLongDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return new Intl.DateTimeFormat("en-CA", { dateStyle: "long", timeZone: "UTC" }).format(
    new Date(Date.UTC(y ?? 1970, (m ?? 1) - 1, d ?? 1)),
  );
}

export type Direction = "gain" | "loss" | "flat";

export function directionOf(value: NumericInput): Direction {
  const n = toNumber(value);
  return n > 0 ? "gain" : n < 0 ? "loss" : "flat";
}

/** "just now", "5 min ago", "3 h ago", "2 days ago". `now` is passed in so server and tests agree. */
export function formatAgo(when: Date, now: Date): string {
  const minutes = Math.floor((now.getTime() - when.getTime()) / 60_000);
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes} min ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} h ago`;
  const days = Math.floor(hours / 24);
  return `${days} ${days === 1 ? "day" : "days"} ago`;
}

/** Axis labels: "$43K", "$1.2M". Display only. */
export function formatCompactMoney(value: NumericInput, currency = "CAD", opts: { hidden?: boolean } = {}): string {
  if (opts.hidden) return MASKED_MONEY;
  return new Intl.NumberFormat("en-CA", {
    style: "currency",
    currency,
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(toNumber(value));
}

/** "Oct 5" for a YYYY-MM-DD string, or "Oct 5, 2025" with `withYear`. */
export function formatShortDate(iso: string, withYear = false): string {
  const [y, m, d] = iso.split("-").map(Number);
  return new Intl.DateTimeFormat("en-CA", {
    month: "short",
    day: "numeric",
    ...(withYear ? { year: "numeric" } : {}),
    timeZone: "UTC",
  }).format(new Date(Date.UTC(y ?? 1970, (m ?? 1) - 1, d ?? 1)));
}
