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

function CountdownBadge({
  value,
  label,
  announce = false,
}: {
  value: string;
  label: string;
  announce?: boolean;
}) {
  return (
    <div className="wedding-countdown__badge">
      <svg
        className="wedding-countdown__badge-frame"
        viewBox="0 0 150 140"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M75 4 C70 4 68 11 62 14 C57 17 51 13 45 13 C33 11 23 15 17 23 C11 31 13 39 17 46 C20 52 20 56 13 61 C7 66 7 74 13 79 C20 84 20 88 17 95 C13 102 11 109 17 117 C23 125 33 129 45 127 C51 127 57 123 62 126 C68 129 70 136 75 136 C80 136 82 129 88 126 C93 123 99 127 105 127 C117 129 127 125 133 117 C139 109 137 102 133 95 C130 88 130 84 137 79 C143 74 143 66 137 61 C130 56 130 52 133 46 C137 39 139 31 133 23 C127 15 117 11 105 13 C99 13 93 17 88 14 C82 11 80 4 75 4Z" />
      </svg>
      <span
        className="wedding-countdown__value"
        aria-live={announce ? "polite" : "off"}
      >
        {value}
      </span>
      <span className="wedding-countdown__unit">{label}</span>
    </div>
  );
}

function LotusOrnament() {
  return (
    <svg
      aria-hidden="true"
      className="wedding-countdown__lotus"
      viewBox="0 0 40 32"
      fill="none"
    >
      <path
        d="M20 5c-2 6-5 9-11 11 3 5 7 6 11 4-4 2-7 5-8 8 4 1 7-1 8-4 1 3 4 5 8 4-1-3-4-6-8-8 4 2 8 1 11-4-6-2-9-5-11-11Z"
        fill="currentColor"
        stroke="currentColor"
        strokeLinejoin="round"
        strokeWidth="1.2"
      />
      <path d="M10 28h20" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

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
      className="wedding-countdown invitation-reveal w-full text-center border"
    >
      <div className="wedding-countdown__inner">
        <div className="wedding-countdown__crest" aria-hidden="true">
          <span />
          <LotusOrnament />
          <span />
        </div>

        <div className="wedding-countdown__title-row">
          <span className="wedding-countdown__rule" aria-hidden="true" />
          <h2>{wedding.countdown.title}</h2>
          <span className="wedding-countdown__rule" aria-hidden="true" />
        </div>

        {timeLeft === null ? (
          <div className="wedding-countdown__grid" aria-label="Loading countdown">
            {units.map((unit) => (
              <CountdownBadge key={unit.key} value="--" label={unit.label} />
            ))}
          </div>
        ) : isComplete ? (
          <p className="wedding-countdown__complete">{wedding.countdown.doneLabel}</p>
        ) : (
          <div className="wedding-countdown__grid">
            {units.map((unit) => (
              <CountdownBadge
                key={unit.key}
                value={String(timeLeft[unit.key]).padStart(2, "0")}
                label={unit.label}
                announce={unit.key !== "seconds"}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
