interface DateOptions {
  locale: string;
  timeZone: string;
}

/** Formats a wedding timestamp with the configured locale and time zone. */
export function formatLongDate(
  iso: string,
  { locale, timeZone }: DateOptions,
): string {
  return new Intl.DateTimeFormat(locale, {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone,
  }).format(new Date(iso));
}

/** Short date for timeline plaques, e.g. "12 Feb 2027". */
export function formatShortDate(
  iso: string,
  { locale, timeZone }: DateOptions,
): string {
  return new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone,
  }).format(new Date(iso));
}

export interface DateParts {
  weekday: string;
  day: string;
  month: string;
  year: string;
}

/** Returns locale-formatted weekday, day, month and year. */
export function dateParts(
  iso: string,
  { locale, timeZone }: DateOptions,
): DateParts {
  const parts = new Intl.DateTimeFormat(locale, {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone,
  }).formatToParts(new Date(iso));
  const pick = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value ?? "";
  return {
    weekday: pick("weekday"),
    day: pick("day"),
    month: pick("month"),
    year: pick("year"),
  };
}

/** Formats time, e.g. "7:00 pm". */
export function formatTime(
  iso: string,
  { locale, timeZone }: DateOptions,
): string {
  return new Intl.DateTimeFormat(locale, {
    hour: "numeric",
    minute: "2-digit",
    timeZone,
  }).format(new Date(iso));
}

/** Formats time range, e.g. "4:30 pm – 8:00 pm". */
export function formatTimeRange(
  startIso: string,
  endIso: string,
  options: DateOptions,
): string {
  return `${formatTime(startIso, options)} – ${formatTime(endIso, options)}`;
}

/** Builds a Google Maps search URL for a venue query. */
export function mapsSearchUrl(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}
