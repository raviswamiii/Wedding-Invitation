import Image from "next/image";
import { wedding } from "@/data/wedding";
import { coupleName, formatFullDate } from "@/lib/wedding";
import { Reveal } from "@/components/ui/Reveal";

export function ClosingSection() {
  return (
    <section className="closing-section" id="closing" aria-labelledby="closing-title">
      <Image src="/images/white-rose.webp" alt="" fill sizes="100vw" className="closing-photo" />
      <div className="closing-shade" aria-hidden="true" />
      <Reveal className="closing-paper paper-texture">
        <p className="eyebrow">Until we meet by the sea</p>
        <h2 id="closing-title">{wedding.invitation.closingMessage}</h2>
        <p className="closing-names">{coupleName(wedding.couple)}</p>
        <p className="closing-date">{formatFullDate(wedding.weddingDate, wedding.locale, wedding.timeZone)}</p>
        <a className="back-to-top" href="#home">Back to the invitation</a>
      </Reveal>
      <footer className="site-footer">
        <span>{coupleName(wedding.couple)}</span>
        <span>{wedding.venue.locality}, {wedding.venue.country}</span>
      </footer>
    </section>
  );
}
