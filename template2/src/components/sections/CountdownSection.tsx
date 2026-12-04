"use client";

import { useSyncExternalStore } from "react";
import Image from "next/image";
import { Birds } from "@/components/ui/Birds";
import { Card3D } from "@/components/ui/Card3D";
import { Mehndi } from "@/components/ui/Mehndi";
import { Reveal } from "@/components/ui/Reveal";
import { wedding } from "@/data/wedding";
import { formatLongDate } from "@/utils/date";

type Unit = "days" | "hours" | "minutes" | "seconds";

function computeRemaining(targetMs: number, nowMs: number): Record<Unit, number> {
  const totalSeconds = Math.max(0, Math.floor((targetMs - nowMs) / 1000));
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
  };
}

/*
 * One clock for the countdown, ticking once a second while anything reads it. Only the numbers read it, each on its
 * own, so a tick re-renders just the digits that changed (never the cards, the painting or the mehndi around them).
 */
let clockNow = 0;
let clockTimer: number | undefined;
const clockListeners = new Set<() => void>();

function subscribeClock(listener: () => void) {
  clockListeners.add(listener);
  if (clockTimer === undefined) {
    clockNow = Date.now();
    clockTimer = window.setInterval(() => {
      clockNow = Date.now();
      clockListeners.forEach((notify) => notify());
    }, 1000);
  }
  return () => {
    clockListeners.delete(listener);
    if (clockListeners.size === 0) {
      window.clearInterval(clockTimer);
      clockTimer = undefined;
    }
  };
}

function readClock() {
  return clockTimer === undefined ? Date.now() : clockNow;
}

/** One unit's number; a new key on each change replays the flip. */
function CountdownDigits({ unit, targetMs }: { unit: Unit; targetMs: number }) {
  const text = useSyncExternalStore(
    subscribeClock,
    () => {
      const value = computeRemaining(targetMs, readClock())[unit];
      return unit === "days" ? String(value) : String(value).padStart(2, "0");
    },
    () => "—",
  );
  return (
    <span key={text} className="countdown-digits">
      {text}
    </span>
  );
}

/**
 * Countdown: a wide painting of Udaipur's old bridge fading softly into the paper, then a title and the four numbers
 * in one row with small gold dots between them (two by two on phones). Each digit flips when it changes.
 */
export function CountdownSection() {
  const { countdown, images, location, site, venue, weddingDate } = wedding;
  const targetMs = new Date(weddingDate).getTime();
  // re-renders the section only once, when the day arrives
  const done = useSyncExternalStore(
    subscribeClock,
    () => readClock() >= targetMs,
    () => false,
  );
  const units: { key: Unit; label: string }[] = [
    { key: "days", label: countdown.units.days },
    { key: "hours", label: countdown.units.hours },
    { key: "minutes", label: countdown.units.minutes },
    { key: "seconds", label: countdown.units.seconds },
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

        {done ? (
          <p className="countdown-done" role="status">
            {countdown.doneLabel}
          </p>
        ) : (
          <div className="countdown-row" role="timer" aria-live="off" aria-label={countdown.title}>
            {units.map((unit, index) => (
              <div key={unit.key} className="countdown-unit">
                {/* each card flips up into place in turn, then tilts with the others */}
                <Card3D variant="tile" rise="flip" delay={0.15 + index * 0.14} tilt={0.9} className="countdown-tile">
                  <span className="countdown-number">
                    <CountdownDigits unit={unit.key} targetMs={targetMs} />
                  </span>
                  <span className="countdown-rule" aria-hidden="true" />
                  <span className="countdown-unit-label">{unit.label}</span>
                </Card3D>
              </div>
            ))}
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
