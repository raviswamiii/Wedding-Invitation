"use client";

import { useEffect, useState } from "react";
import { wedding } from "@/data/wedding";
import { formatFullDate, venueLocation } from "@/lib/wedding";
import { Reveal } from "@/components/ui/Reveal";

function timeLeft(target: number, now: number) {
  const seconds = Math.max(0, Math.floor((target - now) / 1000));
  return [
    { label: "Days", value: Math.floor(seconds / 86400) },
    { label: "Hours", value: Math.floor((seconds % 86400) / 3600) },
    { label: "Minutes", value: Math.floor((seconds % 3600) / 60) },
    { label: "Seconds", value: seconds % 60 },
  ];
}

export function CountdownSection() {
  const [now, setNow] = useState<number | null>(null);
  const target = new Date(wedding.weddingDate).getTime();

  useEffect(() => {
    const tick = () => setNow(Date.now());
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const units = timeLeft(target, now ?? target);

  return (
    <section className="countdown-section" id="countdown" aria-labelledby="countdown-title">
      <div className="mosaic-frame">
        <div className="countdown-paper paper-texture">
          <Reveal>
            <p className="eyebrow">A date to keep</p>
            <h2 id="countdown-title">Counting down</h2>
            <p className="section-intro">{formatFullDate(wedding.weddingDate, wedding.locale, wedding.timeZone)}</p>
          </Reveal>
          {now !== null && now >= target ? (
            <p className="countdown-complete" role="status">Today is the day</p>
          ) : (
            <div className="countdown-grid" role="timer" aria-live="off" aria-label="Time until the wedding">
              {units.map((unit, index) => (
                <Reveal key={unit.label} delay={index * 0.07} className="countdown-reveal">
                  <div className="countdown-unit">
                    <span className="countdown-value">{now === null ? "—" : unit.label === "Days" ? unit.value : String(unit.value).padStart(2, "0")}</span>
                    <span className="countdown-label">{unit.label}</span>
                  </div>
                </Reveal>
              ))}
            </div>
          )}
          <p className="countdown-place">{wedding.venue.name}<span>·</span>{venueLocation(wedding.venue)}</p>
          <span className="countdown-flower" aria-hidden="true">✿</span>
        </div>
      </div>
    </section>
  );
}
