import { getImageProps } from "next/image";
import { Birds } from "@/components/ui/Birds";
import { Ornament, ShapedCard } from "@/components/ui/ShapedCard";
import { Reveal } from "@/components/ui/Reveal";
import { wedding } from "@/data/wedding";
import { coupleDisplayNames, formatLongDate } from "@/utils/date";

/** The terrace painting, landscape on wide screens and a tall crop on phones. */
function ClosingArt() {
  const { closingView, closingViewTall } = wedding.images;
  const common = { alt: "", sizes: "100vw", loading: "eager" as const };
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
      <img {...rest} draggable={false} />
    </picture>
  );
}

/**
 * Closing: the lake from a palm-lined terrace fills the screen, softly fading in from the paper above,
 * with a clean ivory card in the middle. A quiet line of names, hashtag and date closes the page.
 */
export function ClosingSection() {
  const { closing, couple, site, weddingDate } = wedding;
  const names = coupleDisplayNames(couple.partnerOne, couple.partnerTwo);
  const date = formatLongDate(weddingDate, site);

  return (
    <section className="closing" id="closing" aria-labelledby="closing-title">
      <Reveal variant="fade" className="closing-view kenburns">
        <ClosingArt />
        <Birds seed={4} />
      </Reveal>

      <div className="closing-stage">
        <Reveal variant="zoom" className="closing-card-reveal">
          <ShapedCard className="closing-card">
            <p className="eyebrow-caps">{closing.eyebrow}</p>
            <h2 id="closing-title" className="closing-title settle">
              {closing.title}
            </h2>
            <Ornament />
            <p className="closing-message">{closing.message}</p>
            <p className="closing-signature">{names}</p>
            <p className="closing-date">{date}</p>
          </ShapedCard>
        </Reveal>
      </div>

      <footer className="closing-footer">
        <span>{names}</span>
        <span className="gold-dot" aria-hidden="true" />
        <span>{couple.hashtag}</span>
        <span className="gold-dot" aria-hidden="true" />
        <span>{date}</span>
      </footer>
    </section>
  );
}
