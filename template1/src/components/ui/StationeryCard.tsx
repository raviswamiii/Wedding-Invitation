import type { ReactNode } from "react";
import { cx } from "@/utils/cx";

/** Tiny gold flourish for one corner of the inner border (drawn for the top-left; rotated for the others). */
function Corner({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={cx("absolute size-5 text-gold/70", className)}
    >
      <path
        d="M2 16V7a5 5 0 0 1 5-5h9"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path
        d="M6 13V9.5A3.5 3.5 0 0 1 9.5 6H13"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.8"
      />
      <circle cx="2" cy="19" r="1" fill="currentColor" />
      <circle cx="19" cy="2" r="1" fill="currentColor" />
    </svg>
  );
}

/**
 * A printed invitation insert: thick cream card with square corners, a fine double gold border set in from the edge,
 * small gold corner flourishes and a soft paper shadow. Content is centred like printed stationery.
 */
export function StationeryCard({
  children,
  className,
  compact = false,
}: {
  children: ReactNode;
  className?: string;
  compact?: boolean;
}) {
  const outer = compact ? "inset-1.5" : "inset-3";
  const inner = compact ? "inset-[9px]" : "inset-[18px]";
  const corner = compact ? "scale-75" : "";
  return (
    <div
      className={cx(
        "paper relative rounded-[2px] text-center shadow-[0_1px_1px_rgb(75_58_46/0.08),0_24px_44px_-28px_rgb(75_58_46/0.55)] [--paper:#f8efe0]",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cx(
          "pointer-events-none absolute border border-gold/45",
          outer,
        )}
      />
      <span
        aria-hidden="true"
        className={cx(
          "pointer-events-none absolute border border-gold/20",
          inner,
        )}
      />
      <Corner className={cx("left-1 top-1", corner)} />
      <Corner className={cx("right-1 top-1 rotate-90", corner)} />
      <Corner className={cx("bottom-1 right-1 rotate-180", corner)} />
      <Corner className={cx("bottom-1 left-1 -rotate-90", corner)} />
      <div className="relative">{children}</div>
    </div>
  );
}

/** Small spaced capitals used as a heading inside a card (WHEN, WHERE, GETTING THERE). */
export function CardLabel({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p
      className={cx(
        "font-caps text-[0.7rem] uppercase tracking-[0.38em] text-gold md:text-xs",
        className,
      )}
    >
      {children}
    </p>
  );
}

/** Short rules around a small gold diamond. */
export function GoldDivider({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cx("flex items-center justify-center gap-3", className)}
    >
      <span className="h-px w-12 bg-linear-to-r from-transparent to-gold/60" />
      <span className="size-1.5 rotate-45 bg-gold/80" />
      <span className="h-px w-12 bg-linear-to-l from-transparent to-gold/60" />
    </div>
  );
}
