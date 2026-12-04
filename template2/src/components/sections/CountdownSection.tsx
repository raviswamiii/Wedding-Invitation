"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Birds } from "@/components/ui/Birds";
import { Card3D } from "@/components/ui/Card3D";
import { Mehndi } from "@/components/ui/Mehndi";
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
 * Countdown: a wide painting of Udaipur's old bridge fading softly into the paper, then a title and the four numbers
 * in one row with small gold dots between them (two by two on phones). Each digit flips when it changes.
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
  const view = images.countdownView;

  return (
    <section className="countdown" id="countdown" aria-labelledby="countdown-title">
      <Reveal variant="fade" className="countdown-view kenburns">
        <Image src={view.src} alt="" fill sizes="100vw" loading="eager" />
        <Birds seed={2} />
      </Reveal>

      <div className="countdown-content">
        <Reveal className="section-heading">
          <p className="eyebrow-caps">{countdown.eyebrow}</p>
          <h2 id="countdown-title" className="section-title settle">
            {countdown.title}
          </h2>
        </Reveal>

        {now !== null && now >= targetMs ? (
          <p className="countdown-done" role="status">
            {countdown.doneLabel}
          </p>
        ) : (
          <div className="countdown-row" role="timer" aria-live="off" aria-label={countdown.title}>
            {units.map((unit, index) => {
              const text =
                now === null
                  ? "—"
                  : unit.key === "days"
                    ? String(unit.value)
                    : String(unit.value).padStart(2, "0");
              return (
                <div key={unit.key} className="countdown-unit">
                  {/* each card flips up into place in turn, then tilts with the others */}
                  <Card3D variant="tile" rise="flip" delay={0.15 + index * 0.14} tilt={0.9} className="countdown-tile">
                    <span className="countdown-number">
                      {/* a new key on each change replays the flip */}
                      <span key={text} className="countdown-digits">
                        {text}
                      </span>
                    </span>
                    <span className="countdown-rule" aria-hidden="true" />
                    <span className="countdown-unit-label">{unit.label}</span>
                  </Card3D>
                </div>
              );
            })}
          </div>
        )}

        <div className="countdown-date-wrap">
          <Card3D variant="strip" rise="flip" delay={0.75} tilt={0.6} className="countdown-date">
            <span>{formatLongDate(weddingDate, site)}</span>
            <span className="gold-dot" aria-hidden="true" />
            <span>
              {venue.venue.name}, {city}
            </span>
          </Card3D>
        </div>

        {/* a slim mehndi vine beneath the date */}
        <Mehndi art="vine" className="countdown-vine" />
      </div>
    </section>
  );
}
