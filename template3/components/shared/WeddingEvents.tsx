import type { ReactNode } from "react";
import { wedding } from "@/data/wedding";

function formatEventDate(date: string) {
  const parts = new Intl.DateTimeFormat(wedding.site.locale, {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: wedding.site.timeZone,
  }).formatToParts(new Date(date));
  const value = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value ?? "";

  return `${value("day")} ${value("month")}, ${value("year")}`;
}

function formatEventTime(date: string) {
  return new Intl.DateTimeFormat(wedding.site.locale, {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
    timeZone: wedding.site.timeZone,
  }).format(new Date(date));
}

function EventIllustration({ eventId }: { eventId: string }) {
  let artwork: ReactNode;

  if (eventId === "haldi") {
    artwork = (
      <>
        <path
          d="M15 32h34c-1 11-7 17-17 17s-16-6-17-17Z"
          fill="#c88a39"
          stroke="#8c5527"
          strokeWidth="1.8"
        />
        <path d="M13 31h38" stroke="#8c5527" strokeWidth="2.2" />
        <path
          d="M20 30c2-8 7-12 12-12 5 0 10 4 12 12H20Z"
          fill="#e9a91e"
          stroke="#b77725"
          strokeWidth="1.5"
        />
        <path d="M25 24c4-3 8-3 13 0" stroke="#f6cf69" strokeWidth="2" />
        <path d="M22 51h20" stroke="#9b6531" strokeLinecap="round" strokeWidth="2" />
      </>
    );
  } else if (eventId === "tilak-mehndi") {
    artwork = (
      <>
        <path
          d="M21 52V36c0-2 3-2 3 0V22c0-3 4-3 4 0v12-18c0-3 4-3 4 0v18-16c0-3 4-3 4 0v17-12c0-3 4-3 4 0v16l4-6c2-3 5-1 4 2l-7 13c-2 4-5 6-10 6h-4c-4 0-6-2-6-6Z"
          fill="#b66f3d"
          stroke="#784323"
          strokeLinejoin="round"
          strokeWidth="1.7"
        />
        <path
          d="M30 37c-3 3-3 6 0 8 3-2 3-5 0-8Zm7-2c-3 3-3 6 0 8 3-2 3-5 0-8Zm-9 13 8-8m-1 11 6-7"
          fill="none"
          stroke="#f0c374"
          strokeLinecap="round"
          strokeWidth="1.6"
        />
      </>
    );
  } else if (eventId === "sangeet") {
    artwork = (
      <>
        <path
          d="M12 30c0-5 7-9 14-9s14 4 14 9v17c0 5-7 9-14 9s-14-4-14-9V30Z"
          fill="#bf813d"
          stroke="#754521"
          strokeWidth="2"
        />
        <ellipse cx="26" cy="30" rx="14" ry="7" fill="#e1b66e" stroke="#754521" strokeWidth="2" />
        <ellipse cx="26" cy="47" rx="14" ry="8" fill="#b87734" stroke="#754521" strokeWidth="2" />
        <path d="M46 27c0-4 4-7 8-7s7 3 7 7v23c0 4-3 7-7 7s-8-3-8-7V27Z" fill="#a96b31" stroke="#754521" strokeWidth="2" />
        <ellipse cx="53.5" cy="27" rx="7.5" ry="4" fill="#e5c184" stroke="#754521" strokeWidth="2" />
        <path d="M17 31v16m18-16v16m14-19v22" stroke="#f0d49d" strokeWidth="1.6" />
        <path d="m18 18 9-7m25 8 3-8" stroke="#754521" strokeLinecap="round" strokeWidth="2" />
      </>
    );
  } else if (eventId === "reception") {
    artwork = (
      <>
        <path d="M12 13h17l-2 15c-1 5-4 8-7 9v12h6v3H12v-3h6V37c-4-1-6-4-7-9l-2-13Z" fill="#f5cb6c" stroke="#90602f" strokeWidth="2" />
        <path d="M39 13h17l-2 15c-1 5-4 8-7 9v12h6v3H39v-3h6V37c-4-1-6-4-7-9l-2-13Z" fill="#e5ab42" stroke="#90602f" strokeWidth="2" />
        <path d="M13 24h14m13 0h14" stroke="#fff0c1" strokeWidth="2" />
        <path d="M19 50h8m19 0h8" stroke="#90602f" strokeLinecap="round" strokeWidth="2" />
      </>
    );
  } else {
    artwork = (
      <>
        <path d="M14 47h36v5H14zM18 40h28v6H18zM22 34h20v5H22z" fill="#b77a37" stroke="#754522" strokeWidth="1.6" />
        <path d="M32 8c-1 7-8 10-8 17 0 5 4 8 8 8s8-3 8-8c0-4-3-7-3-12-4 3-4 5-5 8-2-4 1-8 0-13Z" fill="#ec5a26" stroke="#a43b1f" strokeWidth="1.5" />
        <path d="M32 20c-2 3-4 5-4 8a4 4 0 0 0 8 0c0-2-2-4-2-6-1 1-1 2-2 3 0-2 1-3 0-5Z" fill="#ffc43d" />
        <path d="M18 32h28" stroke="#704520" strokeWidth="2" />
      </>
    );
  }

  return (
    <svg
      aria-hidden="true"
      className="relative z-10 h-12 w-12 sm:h-[4.5rem] sm:w-[4.5rem]"
      viewBox="0 0 64 64"
      fill="none"
    >
      {artwork}
    </svg>
  );
}

function LotusDivider() {
  return (
    <svg
      aria-hidden="true"
      className="h-7 w-8 text-[#a87831]"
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

function EventBadge({ eventId }: { eventId: string }) {
  return (
    <div className="relative grid h-[76px] w-[76px] place-items-center sm:h-[108px] sm:w-[108px]">
      <svg
        aria-hidden="true"
        className="absolute inset-0 h-full w-full"
        style={{ position: "absolute", inset: 0 }}
        viewBox="0 0 100 100"
        fill="none"
      >
        <path
          d="M50 2c6 0 8 6 12 8 5 2 10-2 15 1 6 3 4 10 8 14s11 3 13 9c2 6-3 10-3 16s6 8 4 14c-2 6-9 5-13 9s-2 11-8 14c-5 3-10-1-15 1-4 2-6 8-12 8s-8-6-12-8c-5-2-10 2-15-1-6-3-4-10-8-14s-11-3-13-9c-2-6 3-10 3-16s-6-8-4-14c2-6 9-5 13-9s2-11 8-14c5-3 10 1 15-1 4-2 6-8 12-8Z"
          fill="#fff7e8"
          fillOpacity="0.72"
          stroke="#c99c57"
          strokeWidth="1.2"
        />
      </svg>
      <span
        className="absolute inset-[7px] rounded-full border border-[#d7b77f]/55"
        style={{ position: "absolute", inset: "7px" }}
      />
      <EventIllustration eventId={eventId} />
    </div>
  );
}

export default function WeddingEvents() {
  const events = [...wedding.events.items].sort(
    (a, b) => new Date(a.start).getTime() - new Date(b.start).getTime(),
  );

  return (
    <section
      id="wedding-events"
      aria-labelledby="wedding-events-heading"
      className="invitation-reveal relative left-1/2 w-screen -translate-x-1/2 bg-transparent px-4 pb-4 pt-3 sm:px-6 sm:pb-4 sm:pt-3"
    >
      <div className="mx-auto w-full max-w-[560px]">
        <div className="flex items-center justify-center gap-3" aria-hidden="true">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#c5954b]" />
          <LotusDivider />
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#c5954b]" />
        </div>

        <div className="mt-1 flex items-center justify-center gap-3 sm:gap-5">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#c5954b]/70 to-[#c5954b]" />
          <h2
            id="wedding-events-heading"
            className="whitespace-nowrap font-display text-[clamp(0.48rem,2.6vw,1.2rem)] font-semibold uppercase tracking-[0.24em] text-[#7e351b]"
          >
            Wedding Events
          </h2>
          <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#c5954b]/70 to-[#c5954b]" />
        </div>

        <div className="mt-3 text-center text-[10px] leading-none text-[#b8873a] sm:mt-4">
          ✦
        </div>

        <ol className="relative mx-auto mt-2 grid w-full max-w-[430px] gap-y-2 before:absolute before:bottom-[42px] before:left-[55px] before:top-[42px] before:z-0 before:w-px before:bg-[#c99a52]/80 before:content-[''] sm:mt-0 sm:gap-y-1 sm:before:bottom-[54px] sm:before:left-[58px] sm:before:top-[54px]">
          {events.map((event) => {
            const eventNameSize =
              event.name.length > 14
                ? "text-[24px] sm:text-[34px]"
                : "text-[27px] sm:text-[42px]";

            return (
              <li
                className="relative z-10 grid min-h-[92px] grid-cols-[112px_minmax(0,1fr)] items-center gap-3 sm:min-h-[131px] sm:grid-cols-[118px_minmax(0,1fr)] sm:gap-[50px]"
                key={event.id}
              >
                <div className="relative flex items-center justify-center">
                  <EventBadge eventId={event.id} />
                  <span
                    className="absolute left-[calc(50%+36px)] top-1/2 h-px w-5 -translate-y-1/2 bg-[#c99a52] after:absolute after:right-0 after:top-1/2 after:h-1.5 after:w-1.5 after:-translate-y-1/2 after:rounded-full after:bg-[#b98132] after:content-[''] sm:left-[calc(50%+52px)]"
                    style={{ position: "absolute" }}
                  />
                </div>

                <div className="min-w-0 py-1">
                  <h3 className={`font-display font-medium leading-none text-[#793719] ${eventNameSize}`}>
                    {event.name}
                  </h3>
                  <p className="mt-1.5 font-body text-[12px] leading-tight text-[#793719] sm:mt-2 sm:text-[16px]">
                    {formatEventDate(event.start)}
                    <span className="mx-1.5 text-[#9b6c32] sm:mx-2">|</span>
                    <span className="uppercase">{formatEventTime(event.start)}</span>
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
