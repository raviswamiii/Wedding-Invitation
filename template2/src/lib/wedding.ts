import type { Couple, Venue } from "@/types/wedding";

export function coupleName(couple: Couple): string {
  return `${couple.partnerOne} & ${couple.partnerTwo}`;
}

export function initials(couple: Couple): string {
  return `${couple.partnerOne.trim().charAt(0)}${couple.partnerTwo.trim().charAt(0)}`;
}

export function formatDate(
  value: string,
  options: {
    locale: string;
    timeZone: string;
    weekday?: "short" | "long";
    year?: "numeric";
  },
): string {
  return new Intl.DateTimeFormat(options.locale, {
    day: "numeric",
    month: "long",
    timeZone: options.timeZone,
    ...(options.weekday ? { weekday: options.weekday } : {}),
    ...(options.year ? { year: options.year } : {}),
  }).format(new Date(value));
}

export function formatFullDate(value: string, locale: string, timeZone: string) {
  return new Intl.DateTimeFormat(locale, {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone,
  }).format(new Date(value));
}

export function formatTime(value: string, locale: string, timeZone: string) {
  return new Intl.DateTimeFormat(locale, {
    hour: "numeric",
    minute: "2-digit",
    timeZone,
  }).format(new Date(value));
}

export function celebrationDate(date: string | null, weddingDate: string) {
  return date ?? weddingDate;
}

export function venueLocation(venue: Venue, includeCountry = false) {
  return [venue.locality, venue.region, ...(includeCountry ? [venue.country] : [])].join(", ");
}

export function mapsSearchUrl(name: string, location: string) {
  const query = encodeURIComponent(`${name}, ${location}`);
  return `https://www.google.com/maps/search/?api=1&query=${query}`;
}
