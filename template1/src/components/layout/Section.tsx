import type { CSSProperties, ReactNode } from "react";
import { DeckleEdge } from "@/components/ui/DeckleEdge";
import type { SectionId } from "@/types/wedding";
import { cx } from "@/utils/cx";

const tones = {
  paper: "#f5ecdf",
  sand: "#ece0cd",
} as const;

interface SectionProps {
  id: SectionId;
  children: ReactNode;
  tone?: keyof typeof tones;
  /** Torn paper edge along the top. */
  edge?: boolean;
  seed?: number;
  className?: string;
  /** Classes for the inner width container. */
  innerClassName?: string;
}

/** Full-width section on handmade paper. Content centres up to a wide max width. */
export function Section({
  id,
  children,
  tone = "paper",
  edge = false,
  seed = 1,
  className,
  innerClassName,
}: SectionProps) {
  const color = tones[tone];
  return (
    <section
      id={id}
      className={cx(
        "paper relative px-[max(2.25rem,9vw)] py-24 md:py-32",
        className,
      )}
      style={{ "--paper": color } as CSSProperties}
    >
      {edge ? <DeckleEdge color={color} seed={seed} /> : null}
      <div className={cx("relative mx-auto max-w-[1400px]", innerClassName)}>
        {children}
      </div>
    </section>
  );
}
