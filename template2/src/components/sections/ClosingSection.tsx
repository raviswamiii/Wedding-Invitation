import Image from "next/image";
import { Drift } from "@/components/ui/Drift";
import { Reveal } from "@/components/ui/Reveal";
import { wedding } from "@/data/wedding";
import { coupleDisplayNames, formatLongDate } from "@/utils/date";

/**
 * Thank-you: a painting of the lake from a palm-lined terrace, with a cream paper card resting over its lower edge,
 * frangipani tucked at its corners, then a small footer.
 */
export function ClosingSection() {
  const { closing, couple, images, location, site, weddingDate } = wedding;
  const names = coupleDisplayNames(couple.partnerOne, couple.partnerTwo);
  const view = images.closingView;
  const spray = images.frangipani;

  return (
    <section className="closing-section paper-surface" id="closing" aria-labelledby="closing-title">
      <Reveal variant="fade" className="closing-view">
        <Drift y={70}>
          <Image
            src={view.src}
            alt={view.alt}
            width={view.width}
            height={view.height}
            sizes="(min-width: 1100px) 1100px, 100vw"
          />
        </Drift>
      </Reveal>

      <div className="closing-stage">
        <Drift y={-36} rotate={-5} className="closing-spray closing-spray--left">
          <Image
            src={spray.src}
            alt=""
            width={spray.width}
            height={spray.height}
            sizes="(min-width: 768px) 260px, 40vw"
            className="sway"
          />
        </Drift>
        <Drift y={40} rotate={6} className="closing-spray closing-spray--right">
          <Image
            src={spray.src}
            alt=""
            width={spray.width}
            height={spray.height}
            sizes="(min-width: 768px) 240px, 36vw"
            className="sway sway--slow"
          />
        </Drift>

        <Reveal variant="rise" className="paper-panel-shadow">
          <div className="paper-panel closing-card">
            <p className="eyebrow-caps">{closing.eyebrow}</p>
            <h2 id="closing-title" className="closing-title">
              {closing.title}
            </h2>
            <p className="closing-message">{closing.message}</p>
            <p className="closing-signature">{names}</p>
            <p className="closing-date">{formatLongDate(weddingDate, site)}</p>
            <a className="pill-link" href="#home">
              {closing.backToTopLabel}
            </a>
          </div>
        </Reveal>
      </div>

      <footer className="closing-footer">
        <span>{names}</span>
        <span>{couple.hashtag}</span>
        <span>{location}</span>
      </footer>
    </section>
  );
}
