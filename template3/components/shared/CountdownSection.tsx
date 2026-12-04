"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { wedding } from "@/data/wedding";

function timeRemaining(targetMs: number, nowMs: number) {
  const totalSec = Math.max(0, Math.floor((targetMs - nowMs) / 1000));
  return {
    days: Math.floor(totalSec / 86400),
    hours: Math.floor((totalSec % 86400) / 3600),
    minutes: Math.floor((totalSec % 3600) / 60),
    seconds: totalSec % 60,
  };
}

/**
 * "The countdown begins" (00:20):
 * Framed by left and right floral garlands, with 4 golden-taupe serif countdown units.
 */
export function CountdownSection() {
  const { countdown, images, weddingDate } = wedding;
  const [now, setNow] = useState<number | null>(null);
  const targetMs = new Date(weddingDate).getTime();

  useEffect(() => {
    const tick = () => setNow(Date.now());
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const remaining = timeRemaining(targetMs, now ?? targetMs);
  const units = [
    { key: "days", label: countdown.units.days, value: remaining.days },
    { key: "hours", label: countdown.units.hours, value: remaining.hours },
    { key: "minutes", label: countdown.units.minutes, value: remaining.minutes },
    { key: "seconds", label: countdown.units.seconds, value: remaining.seconds },
  ];

  return (
    <section
      id="countdown"
      aria-labelledby="countdown-title"
      className="paper-grain relative overflow-hidden bg-paper py-20 md:py-28"
    >
      {/* Left & Right Framing Floral Garlands (00:20) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-2 -left-10 w-[34vw] max-w-[320px] opacity-85 sm:-left-4"
      >
        <Image
          src={images.toranGarland.src}
          alt=""
          width={images.toranGarland.width}
          height={images.toranGarland.height}
          className="h-auto w-full -scale-x-100"
        />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-2 -right-10 w-[34vw] max-w-[320px] opacity-85 sm:-right-4"
      >
        <Image
          src={images.toranGarland.src}
          alt=""
          width={images.toranGarland.width}
          height={images.toranGarland.height}
          className="h-auto w-full"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-3xl px-5 text-center">
        <Reveal>
          <h2
            id="countdown-title"
            className="font-display text-4xl font-medium text-maroon sm:text-5xl"
          >
            {countdown.title}
          </h2>
          <p className="mx-auto mt-3 max-w-md font-body text-base italic text-umber sm:text-lg">
            {countdown.subtitle}
          </p>
        </Reveal>

        {now !== null && now >= targetMs ? (
          <p className="mt-10 font-script text-5xl text-maroon" role="status">
            {countdown.doneLabel}
          </p>
        ) : (
          <div
            className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4 sm:gap-8"
            role="timer"
            aria-live="off"
            aria-label={countdown.title}
          >
            {units.map((unit, idx) => (
              <Reveal key={unit.key} delay={idx * 0.06}>
                <div className="rounded-2xl border border-gold/35 bg-cream/85 px-4 py-5 shadow-xs">
                  <span className="block font-display text-5xl font-medium tabular-nums text-gold sm:text-6xl">
                    {now === null
                      ? "—"
                      : unit.key === "days"
                        ? unit.value
                        : String(unit.value).padStart(2, "0")}
                  </span>
                  <span className="mt-1 block font-caps text-[10px] uppercase tracking-[0.26em] text-umber">
                    {unit.label}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
