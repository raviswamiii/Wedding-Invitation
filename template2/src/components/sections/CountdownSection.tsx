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
 * Countdown band: a full-width painted panorama of Udaipur with torn paper edges, and a wide cream paper strip
 * resting over its lower edge. Title on the left, the four numbers in a row on the right (2 x 2 on phones).
 * Frangipani sits on the strip's corners, outside the text. Each number rolls softly when it changes.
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
  const { countdownView: view, frangipani: spray } = images;

  return (
    <section className="countdown-band" id="countdown" aria-labelledby="countdown-title">
      <div className="countdown-art torn-band" aria-hidden="true">
        <Drift y={70} className="band-art-drift">
          <Image src={view.src} alt="" fill sizes="100vw" className="band-art-img" />
        </Drift>
      </div>

      <div className="countdown-body">
        <Reveal className="countdown-strip-wrap">
          <Drift y={-40} rotate={-4} className="countdown-spray countdown-spray--left">
            <Image
              src={spray.src}
              alt=""
              width={spray.width}
              height={spray.height}
              sizes="(min-width: 768px) 260px, 34vw"
              className="sway"
            />
          </Drift>
          <Drift y={40} rotate={5} className="countdown-spray countdown-spray--right">
            <Image
              src={spray.src}
              alt=""
              width={spray.width}
              height={spray.height}
              sizes="(min-width: 768px) 240px, 32vw"
              className="sway sway--slow"
            />
          </Drift>

          <div className="paper-panel-shadow">
            <div className="paper-panel countdown-strip">
              <div className="countdown-intro">
                <p className="eyebrow-caps">{countdown.eyebrow}</p>
                <h2 id="countdown-title" className="section-title">
                  {countdown.title}
                </h2>
                <p className="countdown-meta">
                  {formatLongDate(weddingDate, site)}
                  <br />
                  {venue.venue.name}, {city}
                </p>
              </div>

              {now !== null && now >= targetMs ? (
                <p className="countdown-done" role="status">
                  {countdown.doneLabel}
                </p>
              ) : (
                <div className="countdown-grid" role="timer" aria-live="off" aria-label={countdown.title}>
                  {units.map((unit, index) => {
                    const text =
                      now === null
                        ? "—"
                        : unit.key === "days"
                          ? String(unit.value)
                          : String(unit.value).padStart(2, "0");
                    return (
                      <Reveal key={unit.key} variant="zoom" delay={0.2 + index * 0.12} className="countdown-unit">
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
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
