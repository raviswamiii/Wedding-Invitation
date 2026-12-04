import { getImageProps } from "next/image";
import { Birds } from "@/components/ui/Birds";
import { InvitationCard3D } from "@/components/ui/InvitationCard3D";
import { wedding } from "@/data/wedding";

/** The card's painted frame: Udaipur painted in thick strokes, portrait on tall screens and landscape on wide ones. */
function CardArt() {
  const { cardPortrait, cardLandscape } = wedding.images;
  const common = { alt: "", sizes: "100vw", loading: "eager" as const };
  const {
    props: { srcSet: wide },
  } = getImageProps({ ...common, ...cardLandscape });
  const {
    props: { srcSet: tall, ...rest },
  } = getImageProps({ ...common, ...cardPortrait });
  return (
    <picture className="invite-card__art">
      <source media="(orientation: landscape)" srcSet={wide} />
      <source srcSet={tall} />
      {/* eslint-disable-next-line jsx-a11y/alt-text -- decorative, alt="" comes from getImageProps */}
      <img {...rest} draggable={false} />
    </picture>
  );
}

/**
 * The invitation card found inside the envelope: the painting fills the screen and a layered 3D card rests on it,
 * holding the couple's names, date and venue (see InvitationCard3D).
 */
export function InvitationCardSection() {
  return (
    <section className="invite-card" id="home" aria-labelledby="invite-card-names">
      <CardArt />
      <Birds seed={1} className="invite-card__birds" />
      <InvitationCard3D />
    </section>
  );
}
