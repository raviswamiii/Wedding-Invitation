import Image from "next/image";
import type { CSSProperties } from "react";
import type { SizedImageAsset } from "@/types/wedding";

type BellSpec = {
  id: string;
  /** Horizontal inset class from outer corner edge */
  offsetClass: string;
  /** Width of the bell illustration container across breakpoints */
  widthClass: string;
  /** Delicate cord extension height above the bell chain */
  cordClass: string;
  /** Individual pendulum animation class */
  swingClass: string;
  /** Desynchronized animation delay for left vs right corners */
  leftDelay: string;
  rightDelay: string;
};

const BELL_ARRANGEMENT: readonly BellSpec[] = [
  {
    id: "outer",
    offsetClass: "left-0",
    widthClass: "w-[36px] sm:w-[46px] lg:w-[54px]",
    cordClass: "h-[34px] sm:h-[62px] lg:h-[82px]",
    swingClass: "bell-sway-1",
    leftDelay: "-0.7s",
    rightDelay: "-2.0s",
  },
  {
    id: "middle",
    offsetClass: "left-[28px] sm:left-[40px] lg:left-[48px]",
    widthClass: "w-[30px] sm:w-[38px] lg:w-[44px]",
    cordClass: "h-[18px] sm:h-[34px] lg:h-[46px]",
    swingClass: "bell-sway-2",
    leftDelay: "-2.4s",
    rightDelay: "-3.7s",
  },
  {
    id: "inner",
    offsetClass: "left-[52px] sm:left-[72px] lg:left-[88px]",
    widthClass: "w-[25px] sm:w-[30px] lg:w-[36px]",
    cordClass: "h-[6px] sm:h-[14px] lg:h-[20px]",
    swingClass: "bell-sway-3",
    leftDelay: "-3.9s",
    rightDelay: "-5.2s",
  },
];

/**
 * Reusable traditional antique-brass hanging temple bells (latkans) arrangement
 * for top-left and mirrored top-right hero corners.
 */
export function HangingBells({
  side,
  bellImage,
}: {
  side: "left" | "right";
  bellImage: SizedImageAsset;
}) {
  const isRight = side === "right";

  return (
    <div
      aria-hidden="true"
      className={
        isRight
          ? "pointer-events-none absolute top-0 right-2.5 h-[220px] w-[80px] sm:right-5 sm:h-[260px] sm:w-[104px] lg:right-8 lg:h-[300px] lg:w-[126px]"
          : "pointer-events-none absolute top-0 left-2.5 h-[220px] w-[80px] sm:left-5 sm:h-[260px] sm:w-[104px] lg:left-8 lg:h-[300px] lg:w-[126px]"
      }
    >
      <div className={isRight ? "relative h-full w-full -scale-x-100" : "relative h-full w-full"}>
        {BELL_ARRANGEMENT.map((bell) => (
          <div
            key={`${side}-${bell.id}`}
            style={{ "--bell-delay": isRight ? bell.rightDelay : bell.leftDelay } as CSSProperties}
            className={`${bell.swingClass} hanging-bell-hover pointer-events-auto ${bell.offsetClass} ${bell.widthClass} absolute top-0 flex origin-top flex-col items-center`}
          >
            <span
              className={`${bell.cordClass} block w-[1.5px] bg-gradient-to-b from-[#8B6D3B]/75 via-[#B08E54]/90 to-[#9E7B42]`}
            />
            <Image
              src={bellImage.src}
              alt=""
              width={bellImage.width}
              height={bellImage.height}
              priority
              className="-mt-px h-auto w-full drop-shadow-[0_2px_4px_rgba(89,67,56,0.12)]"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
