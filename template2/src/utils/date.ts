import type { Partner } from "@/types/wedding";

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

export interface DateParts {
  weekday: string;
  day: string;
  month: string;
  year: string;
}

/** Returns locale-formatted weekday, day, month and year for the invitation card. */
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

/** Formats a time string (e.g., "5:00 pm"). */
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

/** Formats a time range (e.g., "5:00 pm – 11:30 pm"). */
export function formatTimeRange(
  startIso: string,
  endIso: string,
  options: DateOptions,
): string {
  return `${formatTime(startIso, options)} – ${formatTime(endIso, options)}`;
}

/** Returns "PartnerOne & PartnerTwo" from first names. */
export function coupleDisplayNames(one: Partner, two: Partner): string {
  return `${one.firstName} & ${two.firstName}`;
}
