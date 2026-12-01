import Image from "next/image";
import { wedding } from "@/data/wedding";
import { Reveal } from "@/components/ui/Reveal";

export function DressCodeSection() {
  return (
    <section className="dress-section" id="dress-code" aria-labelledby="dress-title">
      <div className="dress-image">
        <Image src={wedding.images.flower} alt={wedding.images.flowerDescription} fill sizes="(max-width: 760px) 100vw, 50vw" />
      </div>
      <Reveal className="dress-copy paper-texture">
        <p className="eyebrow">The little details</p>
        <h2 id="dress-title">Dress code</h2>
        <h3>{wedding.dressCode.title}</h3>
        <p>{wedding.dressCode.description}</p>
        <ul>
          {wedding.dressCode.notes.map((note) => <li key={note}>{note}</li>)}
        </ul>
      </Reveal>
    </section>
  );
}
