const ISO = /^\d{4}-\d{2}-\d{2}$/;

function parseUtc(iso: string): Date {
  return new Date(Date.UTC(Number(iso.slice(0, 4)), Number(iso.slice(5, 7)) - 1, Number(iso.slice(8, 10))));
}

/** True for a real calendar date written as YYYY-MM-DD. */
export function isIsoDate(value: string): boolean {
  return ISO.test(value) && parseUtc(value).toISOString().slice(0, 10) === value;
}

export function addDays(iso: string, days: number): string {
  const date = parseUtc(iso);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

export function yearOf(iso: string): number {
  return Number(iso.slice(0, 4));
}

const weekend = (iso: string): boolean => {
  const day = parseUtc(iso).getUTCDay();
  return day === 0 || day === 6;
};

/** The `n`th given weekday (0 Sunday ... 6 Saturday) of a month, as YYYY-MM-DD. */
function nthWeekday(year: number, month: number, weekday: number, n: number): string {
  const first = new Date(Date.UTC(year, month - 1, 1)).getUTCDay();
  return new Date(Date.UTC(year, month - 1, 1 + ((weekday - first + 7) % 7) + (n - 1) * 7)).toISOString().slice(0, 10);
}

/** Easter Sunday (Gregorian, anonymous algorithm). */
function easter(year: number): string {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(Date.UTC(year, month - 1, day)).toISOString().slice(0, 10);
}

const holidayCache = new Map<number, ReadonlySet<string>>();

/**
 * The days Canadian equity trades do not settle in `year`: the TSX holidays. A fixed-date holiday on
 * a weekend moves to the next weekday not already taken, so Christmas on a Saturday closes Monday the
 * 27th and Boxing Day Tuesday the 28th.
 */
export function settlementHolidays(year: number): ReadonlySet<string> {
  const cached = holidayCache.get(year);
  if (cached) return cached;
  const days = new Set<string>();
  const observe = (iso: string) => {
    let day = iso;
    while (weekend(day) || days.has(day)) day = addDays(day, 1);
    days.add(day);
  };
  const pad = (n: number) => String(n).padStart(2, "0");
  const on = (month: number, day: number) => `${year}-${pad(month)}-${pad(day)}`;

  observe(on(1, 1)); // New Year's Day
  days.add(nthWeekday(year, 2, 1, 3)); // Family Day: third Monday of February
  days.add(addDays(easter(year), -2)); // Good Friday
  days.add(addDays(on(5, 25), -(((parseUtc(on(5, 25)).getUTCDay() + 6) % 7) || 7))); // Victoria Day: the Monday before May 25
  observe(on(7, 1)); // Canada Day
  days.add(nthWeekday(year, 8, 1, 1)); // Civic Holiday: first Monday of August
  days.add(nthWeekday(year, 9, 1, 1)); // Labour Day
  days.add(nthWeekday(year, 10, 1, 2)); // Thanksgiving: second Monday of October
  observe(on(12, 25)); // Christmas
  observe(on(12, 26)); // Boxing Day
  holidayCache.set(year, days);
  return days;
}

/** A day Canadian equity trades settle on: a weekday that is not a TSX holiday. */
export function isBusinessDay(iso: string): boolean {
  return !weekend(iso) && !settlementHolidays(yearOf(iso)).has(iso);
}

/**
 * The next settlement day after `iso`: Canadian equities settle T+1, skipping weekends and TSX
 * holidays. U.S.-listed trades follow the U.S. calendar, which is not modelled, so a trade before a
 * U.S.-only holiday may settle a day earlier here than at the broker.
 */
export function nextBusinessDay(iso: string): string {
  let next = addDays(iso, 1);
  while (!isBusinessDay(next)) next = addDays(next, 1);
  return next;
}
