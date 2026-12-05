"use client";

import { useEffect, useState } from "react";
import { wedding } from "@/data/wedding";

type TimeLeft = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

function getTimeLeft(): TimeLeft {
  const difference = new Date(wedding.weddingDate).getTime() - Date.now();

  if (difference <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / (1000 * 60)) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  };
}

const units = [
  { key: "days", label: wedding.countdown.units.days },
  { key: "hours", label: wedding.countdown.units.hours },
  { key: "minutes", label: wedding.countdown.units.minutes },
  { key: "seconds", label: wedding.countdown.units.seconds },
] as const;

export default function WeddingCountdown() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    const update = () => setTimeLeft(getTimeLeft());

    update();

    const interval = window.setInterval(update, 1000);

    return () => window.clearInterval(interval);
  }, []);

  const isComplete =
    timeLeft !== null &&
    timeLeft.days === 0 &&
    timeLeft.hours === 0 &&
    timeLeft.minutes === 0 &&
    timeLeft.seconds === 0;

  return (
    <section
      id="wedding-countdown"
      aria-label={wedding.countdown.title}
      className="invitation-reveal w-full text-center"
    >
      <div className="mx-auto max-w-md">
        <p className="mb-3 font-serif text-[11px] uppercase tracking-[0.32em] text-[#A77B45]">
          The Auspicious Day
        </p>

        <h2 className="font-hero text-3xl font-medium leading-tight text-[#855638] sm:text-4xl">
          {wedding.countdown.title}
        </h2>

        <p className="mx-auto mt-3 max-w-sm text-xs leading-6 text-[#8B7059] sm:text-sm">
          {wedding.countdown.subtitle}
        </p>

        {timeLeft === null ? (
          <div className="mt-8 h-24" aria-label="Loading countdown" />
        ) : isComplete ? (
          <p className="mt-8 font-hero text-2xl text-[#A36642]">
            {wedding.countdown.doneLabel}
          </p>
        ) : (
          <div className="mt-8 grid grid-cols-4 gap-2 sm:gap-4">
            {units.map((unit) => (
              <div
                key={unit.key}
                className="flex min-w-0 flex-col items-center justify-center rounded-t-full border border-[#C49A61]/60 bg-[#FFF8ED]/65 px-1 py-4 shadow-[0_4px_14px_rgba(130,91,47,0.07)] sm:py-5"
              >
                <span
                  className="font-hero text-2xl font-medium tabular-nums text-[#96633D] sm:text-3xl"
                  aria-live={unit.key === "seconds" ? "off" : "polite"}
                >
                  {String(timeLeft[unit.key]).padStart(2, "0")}
                </span>

                <span className="mt-2 text-[9px] uppercase tracking-[0.12em] text-[#9B8065] sm:text-[10px]">
                  {unit.label}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
