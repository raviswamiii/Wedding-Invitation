"use client";

import { useState } from "react";
import Image from "next/image";
import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/ui/Reveal";
import { wedding } from "@/data/wedding";

/**
 * Meet the Bride & Groom + Circular Rotating Photo Mandala Wheel + Celebration Portrait (00:12 - 00:16).
 */
export function BrideAndGroom() {
  const { brideAndGroom, couple, images } = wedding;
  const gallery = images.gallery;
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <>
      <Section id="couple" tone="paper" labelledBy="couple-title">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="font-caps text-[11px] uppercase tracking-[0.28em] text-gold">
            {brideAndGroom.eyebrow}
          </p>
          <p className="mt-3 font-script text-3xl text-umber sm:text-4xl">
            {brideAndGroom.title}
          </p>
          <h2
            id="couple-title"
            className="mt-1 font-display text-4xl font-medium tracking-wide text-maroon sm:text-6xl"
          >
            {brideAndGroom.subtitle}
          </h2>

          <div className="mx-auto mt-5 w-20">
            <Image
              src={images.pinkLotus.src}
              alt=""
              width={images.pinkLotus.width}
              height={images.pinkLotus.height}
              className="h-auto w-full"
            />
          </div>
        </Reveal>

        {/* Partner Cards */}
        <div className="mx-auto mt-10 grid max-w-4xl gap-6 sm:grid-cols-2">
          <Reveal delay={0.05}>
            <article className="rounded-2xl border border-gold/40 bg-cream/90 p-7 text-center shadow-sm">
              <p className="font-caps text-[10px] uppercase tracking-[0.26em] text-gold">
                {brideAndGroom.brideLabel}
              </p>
              <h3 className="mt-2 font-display text-3xl font-medium text-maroon">
                {couple.partnerTwo.firstName} {couple.partnerTwo.lastName}
              </h3>
              <p className="mt-1 font-caps text-[10px] tracking-[0.16em] text-umber">
                {couple.partnerTwo.parents}
              </p>
              <p className="mt-3 font-body text-base italic leading-relaxed text-cocoa/90">
                {couple.partnerTwo.bio}
              </p>
            </article>
          </Reveal>

          <Reveal delay={0.12}>
            <article className="rounded-2xl border border-gold/40 bg-cream/90 p-7 text-center shadow-sm">
              <p className="font-caps text-[10px] uppercase tracking-[0.26em] text-gold">
                {brideAndGroom.groomLabel}
              </p>
              <h3 className="mt-2 font-display text-3xl font-medium text-maroon">
                {couple.partnerOne.firstName} {couple.partnerOne.lastName}
              </h3>
              <p className="mt-1 font-caps text-[10px] tracking-[0.16em] text-umber">
                {couple.partnerOne.parents}
              </p>
              <p className="mt-3 font-body text-base italic leading-relaxed text-cocoa/90">
                {couple.partnerOne.bio}
              </p>
            </article>
          </Reveal>
        </div>

        {/* 00:14 - 00:15: Rotating Mandala Photo Wheel */}
        <div className="mt-16 flex flex-col items-center">
          <div className="mandala-wheel-stage relative flex size-[310px] items-center justify-center sm:size-[440px] md:size-[500px]">
            {/* Central Caption */}
            <div className="relative z-10 max-w-[155px] text-center sm:max-w-[190px]">
              <p className="font-display text-xl italic leading-snug text-maroon sm:text-2xl">
                {brideAndGroom.wheelCenterLabel}
              </p>
              <p className="mt-1 font-caps text-[9px] uppercase tracking-[0.22em] text-gold">
                {gallery[activeIdx]?.alt}
              </p>
            </div>

            {/* Orbiting Frame Ring */}
            <div className="mandala-wheel absolute inset-0">
              {gallery.map((photo, index) => {
                const angle = (index / gallery.length) * 2 * Math.PI - Math.PI / 2;
                const radiusPct = 39;
                const left = 50 + radiusPct * Math.cos(angle);
                const top = 50 + radiusPct * Math.sin(angle);
                const isSelected = index === activeIdx;

                return (
                  <button
                    key={`${photo.src}-${index}`}
                    type="button"
                    onClick={() => setActiveIdx(index)}
                    aria-label={photo.alt}
                    style={{ left: `${left}%`, top: `${top}%` }}
                    className="mandala-wheel__item group absolute -translate-x-1/2 -translate-y-1/2 focus:outline-none"
                  >
                    <span
                      className={`block size-16 overflow-hidden rounded-xl border-2 bg-cream p-1 shadow-md transition sm:size-24 md:size-28 ${
                        isSelected
                          ? "scale-105 border-maroon"
                          : "border-gold/60 group-hover:scale-105 group-hover:border-maroon/70"
                      }`}
                    >
                      <span className="relative block size-full overflow-hidden rounded-lg">
                        <Image
                          src={photo.src}
                          alt={photo.alt}
                          fill
                          sizes="120px"
                          className="object-cover"
                        />
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </Section>

      {/* 00:16: Full-Bleed Couple Celebration Portrait */}
      <div className="relative h-[52svh] min-h-[340px] w-full overflow-hidden bg-paper sm:h-[68svh]">
        <Image
          src={images.coupleCelebration.src}
          alt={images.coupleCelebration.alt}
          fill
          sizes="100vw"
          className="object-cover object-top"
        />
        <div className="scene-mist-top absolute inset-x-0 top-0 h-20" />
        <div className="scene-mist-bottom absolute inset-x-0 bottom-0 h-24" />
      </div>
    </>
  );
}
