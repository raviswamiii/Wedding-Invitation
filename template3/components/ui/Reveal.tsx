import type { ReactNode } from "react";

/** Static structural wrapper (all scroll-reveal effects removed for direct top-to-bottom scrolling). */
export function Reveal({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return <div className={className}>{children}</div>;
}
