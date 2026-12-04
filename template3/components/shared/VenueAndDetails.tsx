"use client";

import { useState, type FormEvent } from "react";
import { Section } from "@/components/layout/Section";
import { InfoIcon, PinIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { wedding } from "@/data/wedding";
import { formatLongDate, mapsSearchUrl } from "@/utils/date";

/**
 * Looking Forward To See You (Venue + Map), RSVP Form, and Things To Know Grid (00:17 - 00:19).
 */
export function VenueAndDetails() {
  const { location, rsvp, site, thingsToKnow, venueSection } = wedding;
  const [attendance, setAttendance] = useState<"yes" | "no">("yes");
  const [guestCount, setGuestCount] = useState(2);
  const [status, setStatus] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const name = String(form.get("guest-name") ?? "").trim();
    const email = String(form.get("guest-email") ?? "").trim();
    const note = String(form.get("guest-note") ?? "").trim();
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Attending: ${attendance === "yes" ? rsvp.acceptLabel : rsvp.declineLabel}`,
      `Guests: ${attendance === "yes" ? guestCount : 0}`,
      `Note: ${note || "None"}`,
    ].join("\n");

    const subject = encodeURIComponent(`Wedding RSVP - ${name}`);
    window.location.href = `mailto:${rsvp.email}?subject=${subject}&body=${encodeURIComponent(body)}`;
    setStatus(rsvp.confirmedMessage);
  }

  return (
    <Section id="venue" tone="sand" labelledBy="venue-heading">
      {/* 00:17: Looking Forward To See You — Map Card & Venue Details */}
      <Reveal className="mx-auto max-w-2xl text-center">
        <h2
          id="venue-heading"
          className="font-display text-4xl font-medium text-maroon sm:text-5xl"
        >
          {venueSection.heading}
        </h2>
      </Reveal>

      <div className="mx-auto mt-10 grid max-w-5xl items-stretch gap-6 md:grid-cols-2">
        <Reveal>
          <div className="flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-gold/45 bg-cream p-6 shadow-sm">
            {/* Architectural Stylized Map Card */}
            <div className="relative flex min-h-[210px] flex-col items-center justify-center overflow-hidden rounded-xl border border-gold/30 bg-[#f3ead7] p-6 text-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-40"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, rgba(184,139,74,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(184,139,74,0.22) 1px, transparent 1px)",
                  backgroundSize: "36px 36px",
                }}
              />
              <div className="relative z-10 flex flex-col items-center">
                <span className="grid size-12 place-items-center rounded-full border border-maroon/30 bg-cream text-maroon shadow-md">
                  <PinIcon className="size-6" />
                </span>
                <p className="mt-3 font-display text-2xl font-medium text-maroon">
                  {venueSection.venue.name}
                </p>
                <p className="mt-1 font-caps text-[10px] uppercase tracking-[0.2em] text-umber">
                  {location}
                </p>
              </div>
            </div>

            <div className="mt-5 flex justify-center">
              <a
                href={mapsSearchUrl(venueSection.venue.mapQuery)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-maroon/30 bg-maroon px-6 py-2.5 font-caps text-[11px] uppercase tracking-[0.2em] text-cream transition hover:bg-cocoa"
              >
                <PinIcon className="size-4" />
                {venueSection.mapLabel}
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="flex h-full flex-col justify-between rounded-2xl border border-gold/45 bg-cream p-7 shadow-sm">
            <div>
              <p className="font-caps text-[10px] uppercase tracking-[0.26em] text-gold">
                {venueSection.gettingThereLabel}
              </p>
              <h3 className="mt-2 font-display text-3xl font-medium text-maroon">
                {venueSection.venue.name}
              </h3>
              <p className="mt-1 font-body text-base italic text-umber">
                {venueSection.venue.address}
              </p>
              <p className="mt-4 font-body text-base leading-relaxed text-cocoa">
                {venueSection.directionsNote}
              </p>
            </div>

            <ul className="mt-6 space-y-2.5 border-t border-gold/25 pt-4 text-sm text-umber">
              {venueSection.notes.map((note) => (
                <li key={note} className="flex items-start gap-2.5">
                  <span className="mt-2 size-1.5 shrink-0 rotate-45 bg-gold" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>

      {/* 00:18: RSVP & Blessings Form */}
      <Reveal delay={0.1} className="mx-auto mt-14 max-w-2xl">
        <div className="rounded-2xl border border-gold/45 bg-cream p-7 shadow-sm sm:p-10">
          <div className="text-center">
            <h3 className="font-display text-3xl font-medium text-maroon sm:text-4xl">
              {rsvp.heading}
            </h3>
            <p className="mt-1.5 font-body text-base italic text-umber">
              {rsvp.subtitle} ({formatLongDate(rsvp.deadline, site)})
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-7 space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block font-caps text-[10px] uppercase tracking-[0.18em] text-umber">
                {rsvp.nameLabel}
                <input
                  name="guest-name"
                  required
                  autoComplete="name"
                  className="mt-1.5 w-full rounded-lg border border-gold/40 bg-paper/70 px-3.5 py-2.5 font-body text-base normal-case tracking-normal text-cocoa focus:border-maroon focus:outline-none"
                />
              </label>

              <label className="block font-caps text-[10px] uppercase tracking-[0.18em] text-umber">
                {rsvp.emailLabel}
                <input
                  name="guest-email"
                  type="email"
                  required
                  autoComplete="email"
                  className="mt-1.5 w-full rounded-lg border border-gold/40 bg-paper/70 px-3.5 py-2.5 font-body text-base normal-case tracking-normal text-cocoa focus:border-maroon focus:outline-none"
                />
              </label>
            </div>

            <fieldset>
              <legend className="font-caps text-[10px] uppercase tracking-[0.18em] text-umber">
                {rsvp.attendanceLabel}
              </legend>
              <div className="mt-2 grid gap-3 sm:grid-cols-2">
                <label className="flex cursor-pointer items-center gap-2.5 rounded-lg border border-gold/40 bg-paper/60 px-4 py-2.5 text-sm text-cocoa">
                  <input
                    type="radio"
                    name="attendance"
                    checked={attendance === "yes"}
                    onChange={() => setAttendance("yes")}
                    className="accent-sage"
                  />
                  <span>{rsvp.acceptLabel}</span>
                </label>
                <label className="flex cursor-pointer items-center gap-2.5 rounded-lg border border-gold/40 bg-paper/60 px-4 py-2.5 text-sm text-cocoa">
                  <input
                    type="radio"
                    name="attendance"
                    checked={attendance === "no"}
                    onChange={() => setAttendance("no")}
                    className="accent-sage"
                  />
                  <span>{rsvp.declineLabel}</span>
                </label>
              </div>
            </fieldset>

            {attendance === "yes" && (
              <div className="flex items-center justify-between rounded-lg border border-gold/30 bg-paper/50 px-4 py-2.5">
                <span className="font-caps text-[10px] uppercase tracking-[0.18em] text-umber">
                  {rsvp.guestsLabel}
                </span>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    aria-label="Decrease guests"
                    disabled={guestCount <= 1}
                    onClick={() => setGuestCount((n) => Math.max(1, n - 1))}
                    className="grid size-8 place-items-center rounded-full border border-gold/50 text-maroon disabled:opacity-35"
                  >
                    −
                  </button>
                  <output className="min-w-6 text-center font-display text-xl text-maroon">
                    {guestCount}
                  </output>
                  <button
                    type="button"
                    aria-label="Increase guests"
                    disabled={guestCount >= 8}
                    onClick={() => setGuestCount((n) => Math.min(8, n + 1))}
                    className="grid size-8 place-items-center rounded-full border border-gold/50 text-maroon disabled:opacity-35"
                  >
                    +
                  </button>
                </div>
              </div>
            )}

            <label className="block font-caps text-[10px] uppercase tracking-[0.18em] text-umber">
              {rsvp.noteLabel}
              <textarea
                name="guest-note"
                rows={3}
                placeholder={rsvp.notePlaceholder}
                className="mt-1.5 w-full rounded-lg border border-gold/40 bg-paper/70 px-3.5 py-2.5 font-body text-base normal-case tracking-normal text-cocoa focus:border-maroon focus:outline-none"
              />
            </label>

            <div className="text-center">
              <button
                type="submit"
                className="inline-flex cursor-pointer items-center justify-center rounded-lg bg-sage px-8 py-3 font-caps text-[11px] uppercase tracking-[0.22em] text-cream shadow-sm transition hover:opacity-90"
              >
                {rsvp.submitLabel}
              </button>
            </div>

            {status ? (
              <p className="text-center font-body text-sm italic text-sage" role="status">
                {status}
              </p>
            ) : null}
          </form>
        </div>
      </Reveal>

      {/* 00:19: Things To Know (4-Card Icon Grid) */}
      <div className="mx-auto mt-16 max-w-5xl">
        <Reveal className="text-center">
          <h3 className="font-display text-3xl font-medium text-maroon sm:text-4xl">
            {thingsToKnow.heading}
          </h3>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {thingsToKnow.items.map((info, idx) => (
            <Reveal key={info.id} delay={idx * 0.06} className="h-full">
              <article className="flex h-full flex-col items-center rounded-2xl border border-gold/40 bg-cream/95 p-6 text-center shadow-sm">
                <span className="grid size-12 place-items-center rounded-full border border-gold/40 bg-paper text-maroon">
                  <InfoIcon kind={info.icon} className="size-6" />
                </span>
                <h4 className="mt-4 font-display text-2xl font-medium text-cocoa">
                  {info.title}
                </h4>
                <p className="mt-2 font-body text-sm leading-relaxed text-umber">
                  {info.detail}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
