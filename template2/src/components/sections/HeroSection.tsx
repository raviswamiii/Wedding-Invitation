import Image from "next/image";
import { wedding } from "@/data/wedding";
import { coupleName, formatFullDate, venueLocation } from "@/lib/wedding";

export function HeroSection() {
  const { partnerOne, partnerTwo } = wedding.couple;

  return (
    <section className="hero-section" id="home" aria-labelledby="hero-title">
      <Image src="/images/positano-coast.webp" alt="" fill priority sizes="100vw" className="hero-photo" />
      <div className="hero-shade" aria-hidden="true" />
      <div className="hero-content">
        <div className="hero-paper paper-texture">
          <div className="hero-flower-photo" aria-hidden="true" />
          <div className="hero-copy">
            <p className="eyebrow">{wedding.invitation.introduction}</p>
            <h1 id="hero-title" className="hero-title">
              <span>{partnerOne}</span>
              <span className="hero-ampersand" aria-hidden="true">&amp;</span>
              <span>{partnerTwo}</span>
            </h1>
            <p className="hero-message">Join us for a celebration by the sea</p>
            <div className="hero-date-block">
              <time dateTime={wedding.weddingDate}>{formatFullDate(wedding.weddingDate, wedding.locale, wedding.timeZone)}</time>
              <span>{venueLocation(wedding.venue)}</span>
            </div>
          </div>
          <div className="hero-flower-photo hero-flower-photo--bottom" aria-hidden="true" />
        </div>
        <a className="hero-scroll" href="#countdown">Scroll to explore <span aria-hidden="true">↓</span></a>
      </div>
      <span className="hero-caption" aria-hidden="true">{coupleName(wedding.couple)}</span>
    </section>
  );
}
