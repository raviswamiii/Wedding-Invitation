import type { InfoIconKind } from "@/types/wedding";

/** Refined editorial line icons for "Things to know" cards (Weather, Attire, Stay, Travel). */
export function InfoIcon({
  kind,
  className = "size-7",
}: {
  kind: InfoIconKind;
  className?: string;
}) {
  switch (kind) {
    case "weather":
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <circle cx="16" cy="14" r="5" stroke="currentColor" strokeWidth="1.4" />
          <path
            d="M16 4v2.5M16 21.5V24M6 14h2.5M23.5 14H26M9 7l1.8 1.8M21.2 19.2L23 21M23 7l-1.8 1.8M10.8 19.2L9 21"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M8 26.5h16"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            opacity="0.55"
          />
        </svg>
      );
    case "attire":
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M11 6l5 4 5-4 4 4-3 4v12H10V14l-3-4 4-4Z"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path
            d="M16 10v16"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeDasharray="2 2.5"
            opacity="0.65"
          />
        </svg>
      );
    case "stay":
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M6 26V13.5L16 6l10 7.5V26H6Z"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path
            d="M13 26v-6.5a3 3 0 0 1 6 0V26"
            stroke="currentColor"
            strokeWidth="1.3"
          />
        </svg>
      );
    case "travel":
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M7 18l2.5-6.5A2 2 0 0 1 11.4 10h9.2a2 2 0 0 1 1.9 1.5L25 18v6h-2.5v-2h-13v2H7v-6Z"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <circle cx="11" cy="18" r="1.4" fill="currentColor" />
          <circle cx="21" cy="18" r="1.4" fill="currentColor" />
          <path d="M5 26h22" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" opacity="0.55" />
        </svg>
      );
  }
}

export function PinIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21Z"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <circle cx="12" cy="9.5" r="2.2" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}
