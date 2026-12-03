"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Drift } from "@/components/ui/Drift";
import { Reveal } from "@/components/ui/Reveal";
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
 * Live countdown on a cream cotton-paper card whose edge is where the paint stops,
 * with painted frangipani sprays tucked over two corners. Each number rolls softly when it changes.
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
  const spray = images.frangipani;

  return (
    <section className="countdown-section paper-surface" id="countdown" aria-labelledby="countdown-title">
      <Reveal variant="zoom" className="countdown-stage">
        <Drift y={-50} rotate={-4} className="countdown-spray countdown-spray--top">
          <Image
            src={spray.src}
            alt=""
            width={spray.width}
            height={spray.height}
            sizes="(min-width: 768px) 300px, 46vw"
            className="sway"
          />
        </Drift>
        <Drift y={60} rotate={5} className="countdown-spray countdown-spray--bottom">
          <Image
            src={spray.src}
            alt=""
            width={spray.width}
            height={spray.height}
            sizes="(min-width: 768px) 280px, 42vw"
            className="sway sway--slow"
          />
        </Drift>

        <div className="paper-panel-shadow">
          <div className="paper-panel countdown-panel">
            <p className="eyebrow-caps">{countdown.eyebrow}</p>
            <h2 id="countdown-title" className="section-title">
              {countdown.title}
            </h2>

            {now !== null && now >= targetMs ? (
              <p className="countdown-done" role="status">
                {countdown.doneLabel}
              </p>
            ) : (
              <div className="countdown-stack" role="timer" aria-live="off" aria-label={countdown.title}>
                {units.map((unit, index) => {
                  const text =
                    now === null
                      ? "—"
                      : unit.key === "days"
                        ? String(unit.value)
                        : String(unit.value).padStart(2, "0");
                  return (
                    <Reveal key={unit.key} delay={0.25 + index * 0.12} className="countdown-row">
                      <span className="countdown-number">
                        {/* a new key on each change replays the roll-in */}
                        <span key={text} className="countdown-digits">
                          {text}
                        </span>
                      </span>
                      <span className="countdown-unit-label">{unit.label}</span>
                    </Reveal>
                  );
                })}
              </div>
            )}

            <p className="countdown-footer-meta">
              {formatLongDate(weddingDate, site)}
              <span aria-hidden="true"> · </span>
              {venue.venue.name}, {city}
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
