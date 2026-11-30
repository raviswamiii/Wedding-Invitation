import { wedding } from "@/data/wedding";
import { coupleName, venueLocation } from "@/lib/wedding";

const links = [
  { href: "#countdown", label: "Countdown" },
  { href: "#story", label: "Our story" },
  { href: "#celebrations", label: "Celebrations" },
  { href: "#the-day", label: "The day" },
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <a className="site-brand" href="#home" aria-label={`${coupleName(wedding.couple)} invitation home`}>
        <span className="site-brand__names">{coupleName(wedding.couple)}</span>
        <span className="site-brand__place">{venueLocation(wedding.venue)}</span>
      </a>
      <nav className="site-nav" aria-label="Invitation sections">
        {links.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}
      </nav>
      <a className="header-date" href="#countdown">
        {new Intl.DateTimeFormat(wedding.locale, { day: "numeric", month: "short", timeZone: wedding.timeZone }).format(new Date(wedding.weddingDate))}
      </a>
    </header>
  );
}
