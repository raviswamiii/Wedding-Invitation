import type { CSSProperties } from "react";
import { Botanical } from "@/components/ui/Botanical";
import { DeckleEdge } from "@/components/ui/DeckleEdge";
import { Drift, SlideIn } from "@/components/ui/ScrollMotion";
import {
  CardLabel,
  GoldDivider,
  StationeryCard,
} from "@/components/ui/StationeryCard";
import type { FloralName } from "@/types/wedding";
import { cx } from "@/utils/cx";

/** Everything one ceremony shows, already formatted on the server. */
export interface CeremonyData {
  id: string;
  name: string;
  tagline: string;
  description: string;
  wash: string;
  flower?: FloralName;
  venueName: string;
  venueAddress: string;
  shortDate: string;
  dateLabel: string;
  timeLabel: string;
}

const PAPER = "#f5ecdf";

/**
 * One ceremony, as its own full-width section: a big name on one side and a paper card of details on the other.
 * Sections alternate sides, each tinted with its ceremony's colour and decorated with its own flower.
 * The name slides in from its side and drifts slowly while the section scrolls; the card slides in from the other side.
 */
export function Ceremony({
  item,
  index,
  labels,
}: {
  /** Small headings inside the card. */
  labels: { when: string; where: string };
  item: CeremonyData;
  index: number;
}) {
  const flip = index % 2 === 1;
  const tint = `color-mix(in srgb, ${item.wash} 42%, transparent)`;

  return (
    <section
      id={item.id}
      aria-labelledby={`${item.id}-title`}

      className={cx(
        "paper relative overflow-hidden px-[max(2.25rem,9vw)] pt-24 md:pt-32",
        // room below the text for the branch, when this ceremony has one
        item.flower ? "pb-48 md:pb-60" : "pb-24 md:pb-32",
      )}
      style={{ "--paper": PAPER } as CSSProperties}
    >
      <DeckleEdge color={PAPER} seed={index + 6} />
      {/* soft wash of the ceremony's colour behind the name: above the card on phones, beside it on wide screens */}
      <div
        aria-hidden="true"
        className={cx(
          "pointer-events-none absolute inset-0 [--wash-size:95%_30%] [--wash-x:50%] [--wash-y:17%] lg:[--wash-size:55%_75%] lg:[--wash-y:45%]",
          flip ? "lg:[--wash-x:78%]" : "lg:[--wash-x:22%]",
        )}
        style={{
          background: `radial-gradient(var(--wash-size) at var(--wash-x) var(--wash-y), ${tint}, transparent 72%)`,
        }}
      />
      {/*
        An optional branch growing out from behind the curtain on the side opposite the card. It lies almost flat,
        its stem's end tucked just behind the curtain's edge (the scrolled curtain covers about 6vw at the bottom),
        so the whole branch shows. It sits in the space below the name and card, never over text.
      */}
      {item.flower ? (
        <Botanical
          name={item.flower}
          rotate={flip ? -78 : 78}
          flip={flip}
          pivot="50% 100%"
          duration={7 + index}
          delay={index * 0.7}
          parallax={8}
          className={cx(
            "absolute bottom-[2%] w-[36vw] md:w-[12.5vw]",
            flip
              ? "right-[10.7vw] md:right-[6.4vw]"
              : "left-[10.7vw] md:left-[6.4vw]",
          )}
        />
      ) : null}

      <div className="relative mx-auto grid max-w-[1200px] items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <SlideIn
          from={flip ? "right" : "left"}
          className={cx(
            "text-center",
            flip ? "lg:order-2 lg:text-right" : "lg:text-left",
          )}
        >
          <Drift x={flip ? -60 : 60}>
            <p className="font-caps text-xs uppercase tracking-[0.35em] text-umber md:text-sm">
              {String(index + 1).padStart(2, "0")}
              <span aria-hidden="true" className="mx-3 text-gold">
                ·
              </span>
              {item.shortDate}
            </p>
            <h3
              id={`${item.id}-title`}
              className="mt-4 font-display text-[clamp(3.6rem,9vw,8rem)] font-medium italic leading-[0.9] text-cocoa"
            >
              {item.name}
            </h3>
            <p className="mt-4 font-body text-2xl italic text-umber md:text-3xl">
              {item.tagline}
            </p>
            <div
              aria-hidden="true"
              className={cx(
                "mt-7 flex items-center gap-3",
                flip
                  ? "justify-center lg:justify-end"
                  : "justify-center lg:justify-start",
              )}
            >
              <span className="h-px w-14 bg-linear-to-r from-transparent to-gold/60" />
              <span className="size-1.5 rotate-45 bg-gold/80" />
              <span className="h-px w-14 bg-linear-to-l from-transparent to-gold/60" />
            </div>
          </Drift>
        </SlideIn>

        <SlideIn from={flip ? "left" : "right"} delay={0.15}>
          <Drift y={50}>
            {/* printed insert: when, where, and a line about the evening */}
            <StationeryCard className="mx-auto max-w-[480px] px-7 py-9 md:px-10 md:py-10">
              <CardLabel>{labels.when}</CardLabel>
              <p className="mt-2 font-display text-xl font-medium text-cocoa md:text-2xl">
                {item.dateLabel}
              </p>
              <p className="mt-1 font-body text-base italic text-umber md:text-lg">
                {item.timeLabel}
              </p>
              <GoldDivider className="my-5" />
              <CardLabel>{labels.where}</CardLabel>
              <p className="mt-2 font-display text-xl font-medium text-cocoa md:text-2xl">
                {item.venueName}
              </p>
              <p className="mt-1 font-body text-sm italic text-umber md:text-base">
                {item.venueAddress}
              </p>
              <GoldDivider className="my-5" />
              <p className="mx-auto max-w-[24em] font-body text-base italic leading-relaxed text-umber md:text-lg">
                {item.description}
              </p>
            </StationeryCard>
          </Drift>
        </SlideIn>
      </div>
    </section>
  );
}
