import Image from "next/image";
import { wedding } from "@/data/wedding";
import { coupleName } from "@/lib/wedding";
import { Reveal } from "@/components/ui/Reveal";

export function OurStorySection() {
  return (
    <section className="story-section" id="story" aria-labelledby="story-title">
      <div className="story-layout">
        <Reveal className="story-image-wrap">
          <Image src="/images/white-rose.webp" alt="A close, soft-lit white rose" fill sizes="(max-width: 760px) 100vw, 48vw" className="story-image" />
          <span className="story-image-caption">{coupleName(wedding.couple)}</span>
        </Reveal>
        <Reveal delay={0.12} className="story-copy paper-texture">
          <p className="eyebrow">A few words from us</p>
          <h2 id="story-title">{wedding.story.heading}</h2>
          {wedding.story.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <span className="story-signoff">{coupleName(wedding.couple)}</span>
        </Reveal>
      </div>
    </section>
  );
}
