"use client";

import { useMemo, useState, type FormEvent } from "react";
import { wedding } from "@/data/wedding";
import { formatFullDate } from "@/lib/wedding";
import { Reveal } from "@/components/ui/Reveal";

export function RsvpSection() {
  const [attendance, setAttendance] = useState("yes");
  const [guestCount, setGuestCount] = useState(1);
  const [selectedEvents, setSelectedEvents] = useState<string[]>([]);
  const [status, setStatus] = useState("");
  const responseEvents = useMemo(
    () => wedding.events.filter((event) => wedding.rsvp.events.includes(event.id)),
    [],
  );

  function toggleEvent(eventId: string) {
    setSelectedEvents((current) => current.includes(eventId)
      ? current.filter((id) => id !== eventId)
      : [...current, eventId]);
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("guest-name") ?? "");
    const email = String(form.get("guest-email") ?? "");
    const note = String(form.get("guest-note") ?? "");
    const eventNames = responseEvents.filter((item) => selectedEvents.includes(item.id)).map((item) => item.title);
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Attending: ${attendance === "yes" ? "Yes" : "No"}`,
      `Guests: ${guestCount}`,
      `Events: ${eventNames.length ? eventNames.join(", ") : "None selected"}`,
      `Children: ${form.get("children") === "yes" ? "Yes" : "No"}`,
      `Note / dietary needs: ${note || "None"}`,
    ].join("\n");
    const subject = encodeURIComponent(`Wedding RSVP - ${name}`);
    window.location.href = `mailto:${wedding.rsvp.email}?subject=${subject}&body=${encodeURIComponent(body)}`;
    setStatus("Your email app is opening with your reply. Please send the message there to complete your RSVP.");
  }

  return (
    <section className="rsvp-section" id="rsvp" aria-labelledby="rsvp-title">
      <Reveal className="rsvp-heading">
        <p className="eyebrow">We hope you can join us</p>
        <h2 id="rsvp-title">Kindly reply</h2>
        <p>Please reply by <time dateTime={wedding.rsvp.deadline}>{formatFullDate(wedding.rsvp.deadline, wedding.locale, wedding.timeZone)}</time>.</p>
      </Reveal>
      <Reveal className="rsvp-card paper-texture">
        <form onSubmit={submit}>
          <div className="rsvp-fields rsvp-fields--two">
            <label>Full name<input name="guest-name" autoComplete="name" required /></label>
            <label>Email address<input name="guest-email" type="email" autoComplete="email" required /></label>
          </div>
          <fieldset>
            <legend>Will you be joining us?</legend>
            <div className="choice-row">
              <label className="choice-pill"><input type="radio" name="attendance" value="yes" checked={attendance === "yes"} onChange={() => setAttendance("yes")} /> Joyfully accepts</label>
              <label className="choice-pill"><input type="radio" name="attendance" value="no" checked={attendance === "no"} onChange={() => setAttendance("no")} /> Regretfully declines</label>
            </div>
          </fieldset>
          {attendance === "yes" && (
            <>
              <div className="rsvp-guests">
                <span>Number of guests</span>
                <div className="stepper" aria-label="Number of guests">
                  <button type="button" aria-label="Remove one guest" disabled={guestCount <= 1} onClick={() => setGuestCount((value) => Math.max(1, value - 1))}>−</button>
                  <output aria-live="polite">{guestCount}</output>
                  <button type="button" aria-label="Add one guest" disabled={guestCount >= 8} onClick={() => setGuestCount((value) => Math.min(8, value + 1))}>＋</button>
                </div>
              </div>
              <fieldset>
                <legend>Which celebrations will you attend?</legend>
                <div className="event-checks">
                  {responseEvents.map((item) => (
                    <label key={item.id}><input type="checkbox" checked={selectedEvents.includes(item.id)} onChange={() => toggleEvent(item.id)} />{item.title}</label>
                  ))}
                </div>
              </fieldset>
              <fieldset>
                <legend>Will children be joining you?</legend>
                <div className="choice-row choice-row--small">
                  <label className="choice-pill"><input type="radio" name="children" value="yes" /> Yes</label>
                  <label className="choice-pill"><input type="radio" name="children" value="no" defaultChecked /> No</label>
                </div>
              </fieldset>
            </>
          )}
          <label className="rsvp-note">A note for us <textarea name="guest-note" rows={3} placeholder={wedding.rsvp.note} /></label>
          <button className="submit-rsvp" type="submit">Send your reply <span aria-hidden="true">↗</span></button>
          <p className="rsvp-status" role="status">{status}</p>
        </form>
      </Reveal>
    </section>
  );
}
