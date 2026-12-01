import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { ScallopedCard } from "@/components/ui/ThickCard";
import { wedding } from "@/data/wedding";
import { coupleDisplayNames, formatLongDate } from "@/utils/date";

/**
 * Closing thank-you stationery card framed with painted olive foliage and floral clusters
 * over a soft Mediterranean coastal wash.
 */
export function ClosingSection() {
  const { closing, couple, images, location, site, weddingDate } = wedding;
  const names = coupleDisplayNames(couple.partnerOne, couple.partnerTwo);

  return (
    <section
      className="closing-section paper-surface"
      id="closing"
      aria-labelledby="closing-title"
    >
      <div className="closing-backdrop" aria-hidden="true">
        <Image src={images.coastalVilla.src} alt="" fill sizes="100vw" />
      </div>

      <div className="closing-stage">
        <Image
          src={images.oliveBranch.src}
          alt=""
          width={images.oliveBranch.width}
          height={images.oliveBranch.height}
          aria-hidden="true"
          className="closing-olive-accent"
        />
        <Image
          src={images.floralCluster.src}
          alt=""
          width={images.floralCluster.width}
          height={images.floralCluster.height}
          aria-hidden="true"
          className="closing-floral-accent"
        />

        <Reveal>
          <ScallopedCard>
            <div className="closing-card-inner">
              <p className="eyebrow-caps">{closing.eyebrow}</p>
              <h2 id="closing-title" className="closing-title">
                {closing.title}
              </h2>
              <p className="closing-message">{closing.message}</p>
              <p className="closing-signature">{names}</p>
              <p className="closing-date-meta">
                {formatLongDate(weddingDate, site)}
              </p>
              <a className="stone-button stone-button--dark" href="#home">
                {closing.backToTopLabel}
              </a>
            </div>
          </ScallopedCard>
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
