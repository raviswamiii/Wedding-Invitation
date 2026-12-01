import Image from "next/image";
import { wedding } from "@/data/wedding";
import { coupleName, formatFullDate, venueLocation } from "@/lib/wedding";

export function HeroSection() {
  const { partnerOne, partnerTwo } = wedding.couple;

  return (
    <section className="hero-section paper-texture" id="home" aria-labelledby="hero-title">
      <div className="hero-scene" aria-hidden="true">
        <Image src={wedding.images.coast} alt="" fill priority sizes="100vw" className="hero-scene__photo" />
        <span className="hero-scene__veil" />
      </div>
      <div className="hero-ornament hero-ornament--top" aria-hidden="true"><Image src={wedding.images.flower} alt="" fill sizes="180px" /></div>
      <div className="hero-ornament hero-ornament--bottom" aria-hidden="true"><Image src={wedding.images.flower} alt="" fill sizes="220px" /></div>
      <div className="hero-content">
        <div className="hero-seal" aria-hidden="true">{wedding.couple.partnerOne[0]} <span>&</span> {wedding.couple.partnerTwo[0]}</div>
        <p className="eyebrow hero-eyebrow">Together with our families</p>
        <h1 id="hero-title" className="hero-title">
          <span>{partnerOne}</span><span className="hero-ampersand" aria-hidden="true">&</span><span>{partnerTwo}</span>
        </h1>
        <p className="hero-message">{wedding.invitation.introduction}</p>
        <div className="hero-divider" aria-hidden="true"><span />✦<span /></div>
        <div className="hero-date-block">
          <time dateTime={wedding.weddingDate}>{formatFullDate(wedding.weddingDate, wedding.locale, wedding.timeZone)}</time>
          <span>{venueLocation(wedding.venue)}</span>
        </div>
        <a className="hero-scroll" href="#countdown">Scroll to explore <span aria-hidden="true">↓</span></a>
      </div>
      <span className="hero-caption" aria-hidden="true">{coupleName(wedding.couple)}</span>
    </section>
  );
}
