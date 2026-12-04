import type { ReactNode } from "react";
import { cx } from "@/utils/cx";

/** Shared section wrapper with consistent vertical rhythm and warm sandstone backgrounds. */
export function Section({
  id,
  children,
  tone = "paper",
  className,
  labelledBy,
}: {
  id: string;
  children: ReactNode;
  tone?: "paper" | "sand" | "cream";
  className?: string;
  labelledBy?: string;
}) {
  const toneClass =
    tone === "sand"
      ? "bg-sand"
      : tone === "cream"
        ? "bg-cream"
        : "bg-paper";

  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cx(
        "paper-grain relative overflow-x-clip py-16 md:py-24",
        toneClass,
        className,
      )}
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">{children}</div>
    </section>
  );
}
