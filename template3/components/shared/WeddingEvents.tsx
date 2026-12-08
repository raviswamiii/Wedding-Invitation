import Image from "next/image";
import { wedding } from "@/data/wedding";
import InvitationDivider from "./InvitationDivider";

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

function EventBadge({ eventId }: { eventId: string }) {
  const src =
    eventBadgeImages[eventId] ?? "/images/events/vedic-fire-emblem.png";

  return (
    <div className="h-[104px] w-[104px] md:h-[176px] md:w-[176px]">
      <Image
        src={src}
        alt=""
        aria-hidden="true"
        width={512}
        height={512}
        sizes="(min-width: 768px) 176px, 104px"
        className="h-full w-full object-contain"
      />
    </div>
  );
}

export default function WeddingEvents({
  variant = "desktop",
}: {
  variant?: "desktop" | "mobile";
}) {
  const isMobileOverlay = variant === "mobile";

  const headingId = isMobileOverlay
    ? "wedding-events-heading-mobile"
    : "wedding-events-heading";

  const events = [...wedding.events.items].sort(
    (a, b) => new Date(a.start).getTime() - new Date(b.start).getTime(),
  );

  return (
    <section
      id={isMobileOverlay ? "wedding-events-mobile" : "wedding-events"}
      aria-labelledby={headingId}
      className={
        isMobileOverlay
          ? "relative w-full max-w-[900px] bg-transparent px-4 pb-6 pt-2 sm:px-6 sm:pb-8 sm:pt-4 lg:hidden"
          : "invitation-reveal relative w-[92vw] max-w-[900px] bg-transparent px-2 pb-7 pt-6 sm:px-4 sm:pb-9 sm:pt-8 hidden lg:block"
      }
    >
      <div className="w-full">
        <InvitationDivider />

        <div className="wedding-events__title-row mt-1 flex items-center justify-center gap-3 sm:gap-5">
          <span className="relative h-px flex-1 bg-gradient-to-r from-transparent via-[#c5954b]/70 to-[#c5954b] after:absolute after:right-0 after:top-1/2 after:h-1 after:w-1 after:-translate-y-1/2 after:rotate-45 after:bg-[#b98132] after:content-['']" />

          <h2
            id={headingId}
            className="whitespace-nowrap font-display text-[clamp(0.48rem,2.6vw,1.2rem)] font-semibold uppercase tracking-[0.24em] text-[#7e351b]"
          >
            Wedding Events
          </h2>

          <span className="relative h-px flex-1 scale-x-[-1] bg-gradient-to-r from-transparent via-[#c5954b]/70 to-[#c5954b] after:absolute after:right-0 after:top-1/2 after:h-1 after:w-1 after:-translate-y-1/2 after:rotate-45 after:bg-[#b98132] after:content-['']" />
        </div>

        <div className="mt-4 text-center text-[11px] leading-none text-[#b8873a] sm:mt-5 sm:text-xs">
          ✦
        </div>

        <ol
          className="
    relative mx-auto mt-5
    grid w-fit max-w-full
    gap-y-5
    before:absolute before:bottom-[65px]
    before:left-[52px] before:top-[65px]
    before:z-0 before:w-px
    before:bg-[#c99a52]/80
    before:content-['']

    md:mt-6
    md:w-fit md:max-w-full
    md:gap-y-6
    md:before:bottom-[100px]
    md:before:left-[88px]
    md:before:top-[100px]
  "
        >
          {events.map((event) => {
            const eventNameSize =
              event.name.length > 14
                ? "text-[28px] md:text-[48px]"
                : "text-[32px] md:text-[58px]";

            return (
              <li
                key={event.id}
                className="
  relative z-10
  grid min-h-[130px]
  grid-cols-[104px_auto]
  items-center gap-10

  md:min-h-[200px]
  md:grid-cols-[176px_auto]
  md:gap-12
"
              >
                {/* Event icon and connecting line */}
                <div className="relative flex items-center justify-center">
                  <EventBadge eventId={event.id} />

                  <span
                    className="
                      absolute
                      left-[calc(50%+54px)]
                      top-1/2
                      h-px w-6
                      -translate-y-1/2
                      bg-[#c99a52]

                      after:absolute
                      after:right-0 after:top-1/2
                      after:h-1.5 after:w-1.5
                      after:-translate-y-1/2
                      after:rounded-full
                      after:bg-[#b98132]
                      after:content-['']

                      md:left-[calc(50%+86px)]
                      md:w-10
                    "
                  />
                </div>

                {/* Event details */}
                <div className="min-w-0 py-1 text-left">
                  <h3
                    className={`font-display font-medium leading-none text-[#793719] ${eventNameSize}`}
                  >
                    {event.name}
                  </h3>

                  <p className="wedding-event__date-time mt-3 whitespace-nowrap font-body text-[14px] leading-snug text-[#793719] md:mt-4 md:text-[22px]">
                    <span>{formatEventDate(event.start)}</span>

                    <span className="wedding-event__date-separator mx-1.5 text-[#9b6c32] md:mx-2">
                      |
                    </span>

                    <span className="uppercase">
                      {formatEventTime(event.start)}
                    </span>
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
