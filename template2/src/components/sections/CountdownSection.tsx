"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { ScallopedCard } from "@/components/ui/ThickCard";
import { wedding } from "@/data/wedding";
import { formatLongDate } from "@/utils/date";

function computeRemaining(targetMs: number, nowMs: number) {
  const totalSeconds = Math.max(0, Math.floor((targetMs - nowMs) / 1000));
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
  };
}

/**
 * Live countdown framed inside a hand-painted blue-and-white tile mosaic border,
 * lush watercolour floral clusters on both flanks, and a thick scalloped cream card.
 */
export function CountdownSection() {
  const { countdown, images, location, site, venue, weddingDate } = wedding;
  const [now, setNow] = useState<number | null>(null);
  const targetMs = new Date(weddingDate).getTime();

  useEffect(() => {
    const tick = () => setNow(Date.now());
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const remaining = computeRemaining(targetMs, now ?? targetMs);
  const units = [
    { key: "days", label: countdown.units.days, value: remaining.days },
    { key: "hours", label: countdown.units.hours, value: remaining.hours },
    { key: "minutes", label: countdown.units.minutes, value: remaining.minutes },
    { key: "seconds", label: countdown.units.seconds, value: remaining.seconds },
  ];

  const city = location.split(",")[0].trim();

  return (
    <section
      className="countdown-section paper-surface"
      id="countdown"
      aria-labelledby="countdown-title"
    >
      <div className="countdown-stage">
        <Image
          src={images.florals.src}
          alt=""
          width={images.florals.width}
          height={images.florals.height}
          aria-hidden="true"
          className="countdown-florals-left"
        />
        <Image
          src={images.florals.src}
          alt=""
          width={images.florals.width}
          height={images.florals.height}
          aria-hidden="true"
          className="countdown-florals-right"
        />

        <div className="countdown-mosaic-frame">
          <ScallopedCard>
            <div className="countdown-card-inner">
              <Reveal>
                <h2 id="countdown-title" className="countdown-title">
                  {countdown.title}
                </h2>
                <p className="eyebrow-caps countdown-date-eyebrow">
                  {countdown.eyebrow}
                </p>
              </Reveal>

              {now !== null && now >= targetMs ? (
                <p className="countdown-done" role="status">
                  {countdown.doneLabel}
                </p>
              ) : (
                <div
                  className="countdown-stack"
                  role="timer"
                  aria-live="off"
                  aria-label={countdown.title}
                >
                  {units.map((unit) => (
                    <div key={unit.key} className="countdown-row">
                      <span className="countdown-number">
                        {now === null
                          ? "—"
                          : unit.key === "days"
                            ? unit.value
                            : String(unit.value).padStart(2, "0")}
                      </span>
                      <span className="countdown-unit-label">{unit.label}</span>
                    </div>
                  ))}
                </div>
              )}

              <p className="countdown-footer-meta">
                {formatLongDate(weddingDate, site)} · {venue.venue.name}, {city}
              </p>
            </div>
          </ScallopedCard>
        </div>
      </div>
    </section>
  );
}
