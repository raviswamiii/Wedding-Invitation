import type { ReactNode } from "react";
import { cx } from "@/utils/cx";

/**
 * Ornate scalloped & gold-rimmed Indian wedding parchment plaque,
 * matching the arched ceremonial invitation card (00:05) and timeline cards (00:10).
 */
export function ScallopedPlaque({
  children,
  className,
  variant = "timeline",
}: {
  children: ReactNode;
  className?: string;
  variant?: "grand" | "timeline";
}) {
  return (
    <div
      className={cx(
        "mandir-plaque",
        variant === "grand" ? "mandir-plaque--grand" : "mandir-plaque--timeline",
        className,
      )}
    >
      <div className="mandir-plaque__inner-border" aria-hidden="true" />
      <div className="mandir-plaque__content">{children}</div>
    </div>
  );
}
