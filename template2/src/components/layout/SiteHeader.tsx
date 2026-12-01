import { wedding } from "@/data/wedding";
import { coupleName } from "@/lib/wedding";

const links = [
  { href: "#story", label: "Our story" },
  { href: "#celebrations", label: "The weekend" },
  { href: "#the-day", label: "The day" },
  { href: "#venue", label: "Stay & travel" },
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <a className="site-brand" href="#home" aria-label={`${coupleName(wedding.couple)} invitation home`}>
        <span className="site-brand__monogram">{wedding.couple.partnerOne[0]} <i>&</i> {wedding.couple.partnerTwo[0]}</span>
        <span className="site-brand__names">{coupleName(wedding.couple)}</span>
      </a>
      <nav className="site-nav" aria-label="Invitation sections">
        {links.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}
      </nav>
      <a className="header-rsvp" href="#rsvp">Kindly reply <span aria-hidden="true">↗</span></a>
    </header>
  );
}
