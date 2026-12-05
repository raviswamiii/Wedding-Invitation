import Image from "next/image";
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

const eventBadgeImages: Record<string, string> = {
  haldi: "/images/events/haldi-emblem.png",
  "tilak-mehndi": "/images/events/mehndi-emblem.png",
  sangeet: "/images/events/sangeet-emblem.png",
  reception: "/images/events/reception-emblem.png",
  "baraat-pheras": "/images/events/vedic-fire-emblem.png",
};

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
  const src = eventBadgeImages[eventId] ?? "/images/events/vedic-fire-emblem.png";

  return (
    <div className="h-[84px] w-[84px] sm:h-32 sm:w-32">
      <Image
        src={src}
        alt=""
        aria-hidden="true"
        width={512}
        height={512}
        sizes="(min-width: 640px) 128px, 84px"
        className="h-full w-full object-contain"
      />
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
      className="invitation-reveal relative left-1/2 w-screen -translate-x-1/2 bg-transparent px-4 pb-6 pt-5 sm:px-8 sm:pb-8 sm:pt-7"
    >
      <div className="mx-auto w-full max-w-[680px]">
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

        <div className="mt-4 text-center text-[11px] leading-none text-[#b8873a] sm:mt-5 sm:text-xs">
          ✦
        </div>

        <ol className="relative mx-auto mt-3 grid w-full max-w-[500px] gap-y-3 before:absolute before:bottom-[52px] before:left-[59px] before:top-[52px] before:z-0 before:w-px before:bg-[#c99a52]/80 before:content-[''] sm:mt-2 sm:gap-y-2 sm:before:bottom-[74px] sm:before:left-[67px] sm:before:top-[74px]">
          {events.map((event) => {
            const eventNameSize =
              event.name.length > 14
                ? "text-[26px] sm:text-[39px]"
                : "text-[30px] sm:text-[48px]";

            return (
              <li
                className="relative z-10 grid min-h-[104px] grid-cols-[120px_minmax(0,1fr)] items-center gap-3 sm:min-h-[148px] sm:grid-cols-[136px_minmax(0,1fr)] sm:gap-[52px]"
                key={event.id}
              >
                <div className="relative flex items-center justify-center">
                  <EventBadge eventId={event.id} />
                  <span
                    className="absolute left-[calc(50%+40px)] top-1/2 h-px w-6 -translate-y-1/2 bg-[#c99a52] after:absolute after:right-0 after:top-1/2 after:h-1.5 after:w-1.5 after:-translate-y-1/2 after:rounded-full after:bg-[#b98132] after:content-[''] sm:left-[calc(50%+62px)] sm:w-7"
                    style={{ position: "absolute" }}
                  />
                </div>

                <div className="min-w-0 py-1">
                  <h3 className={`font-display font-medium leading-none text-[#793719] ${eventNameSize}`}>
                    {event.name}
                  </h3>
                  <p className="mt-2 font-body text-[13px] leading-tight text-[#793719] sm:mt-2.5 sm:text-[18px]">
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
