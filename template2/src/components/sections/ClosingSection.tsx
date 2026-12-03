import Image, { getImageProps } from "next/image";
import { Drift } from "@/components/ui/Drift";
import { Reveal } from "@/components/ui/Reveal";
import { wedding } from "@/data/wedding";
import { coupleDisplayNames, formatLongDate } from "@/utils/date";

/** The terrace painting, landscape on wide screens and a tall crop on phones. */
function ClosingArt() {
  const { closingView, closingViewTall } = wedding.images;
  const common = { alt: "", sizes: "100vw" };
  const {
    props: { srcSet: wide },
  } = getImageProps({ ...common, ...closingView });
  const {
    props: { srcSet: tall, ...rest },
  } = getImageProps({ ...common, ...closingViewTall });
  return (
    <picture>
      <source media="(orientation: landscape)" srcSet={wide} />
      <source srcSet={tall} />
      {/* eslint-disable-next-line jsx-a11y/alt-text -- decorative, alt="" comes from getImageProps */}
      <img {...rest} className="band-art-img" draggable={false} />
    </picture>
  );
}

/**
 * Thank-you band: the lake seen from a palm-lined terrace fills the screen (torn top edge), with a cream paper card
 * in the middle and frangipani on its outer corners. A slim footer follows on the paper.
 */
export function ClosingSection() {
  const { closing, couple, images, location, site, weddingDate } = wedding;
  const names = coupleDisplayNames(couple.partnerOne, couple.partnerTwo);
  const spray = images.frangipani;

  return (
    <section className="closing-band" id="closing" aria-labelledby="closing-title">
      <div className="closing-art torn-band" aria-hidden="true">
        <Drift y={80} className="band-art-drift">
          <ClosingArt />
        </Drift>
      </div>

      <div className="closing-stage">
        <Reveal variant="zoom" className="closing-card-wrap">
          <Drift y={-30} rotate={-5} className="closing-spray closing-spray--left">
            <Image
              src={spray.src}
              alt=""
              width={spray.width}
              height={spray.height}
              sizes="(min-width: 768px) 240px, 34vw"
              className="sway"
            />
          </Drift>
          <Drift y={34} rotate={6} className="closing-spray closing-spray--right">
            <Image
              src={spray.src}
              alt=""
              width={spray.width}
              height={spray.height}
              sizes="(min-width: 768px) 220px, 30vw"
              className="sway sway--slow"
            />
          </Drift>

          <div className="paper-panel-shadow">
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
