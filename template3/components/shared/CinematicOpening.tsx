"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { wedding } from "@/data/wedding";
import { formatLongDate, formatTime } from "@/utils/date";

gsap.registerPlugin(ScrollTrigger);

/**
 * 7-Scene Cinematic Indian Wedding Opening & Hero Camera Journey:
 * 1. Misty mountain sky + emerging small sandstone temple shikhara + saffron flag
 * 2. Corner marigold florals + independently descending & swinging brass bells
 * 3. Couple names reveal above temple (from centralized wedding.ts)
 * 4. Crossfade transformation into full grand symmetrical sandstone temple
 * 5. Bride (red lehenga, left) & Groom (ivory sherwani, right) walking on white pathway
 * 6. Forward camera dolly through symmetrical garden wings, planters & gates
 * 7. White pathway morphs into the scalloped ivory & gold Ganesha invitation card
 */
export function CinematicOpening() {
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  // Intro refs (0 - 3.5s autoplay)
  const skyRef = useRef<HTMLDivElement>(null);
  const shikharaIntroRef = useRef<HTMLDivElement>(null);
  const floralLeftRef = useRef<HTMLDivElement>(null);
  const floralRightRef = useRef<HTMLDivElement>(null);
  const bellsLeftRef = useRef<HTMLDivElement>(null);
  const bellsRightRef = useRef<HTMLDivElement>(null);
  const namesIntroRef = useRef<HTMLDivElement>(null);
  const scrollHintRef = useRef<HTMLAnchorElement>(null);

  // Scroll-scrubbed camera journey refs (Scenes 03 - 07)
  const shikharaScrollRef = useRef<HTMLDivElement>(null);
  const namesScrollRef = useRef<HTMLDivElement>(null);
  const decorScrollRef = useRef<HTMLDivElement>(null);
  const grandTempleRef = useRef<HTMLDivElement>(null);
  const pathwayRef = useRef<HTMLDivElement>(null);
  const gardenLeftRef = useRef<HTMLDivElement>(null);
  const gardenRightRef = useRef<HTMLDivElement>(null);
  const plantersLeftRef = useRef<HTMLDivElement>(null);
  const plantersRightRef = useRef<HTMLDivElement>(null);
  const brideRef = useRef<HTMLDivElement>(null);
  const groomRef = useRef<HTMLDivElement>(null);
  const ivoryVeilRef = useRef<HTMLDivElement>(null);
  const invitationCardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    const stage = stageRef.current;
    if (!track || !stage) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      // Static accessible fallback showing opening temple + invitation clearly
      gsap.set(
        [
          skyRef.current,
          shikharaIntroRef.current,
          floralLeftRef.current,
          floralRightRef.current,
          bellsLeftRef.current,
          bellsRightRef.current,
          namesIntroRef.current,
          scrollHintRef.current,
        ],
        { opacity: 1, x: 0, y: 0, scale: 1 },
      );
      gsap.set(
        [
          grandTempleRef.current,
          pathwayRef.current,
          gardenLeftRef.current,
          gardenRightRef.current,
          plantersLeftRef.current,
          plantersRightRef.current,
          brideRef.current,
          groomRef.current,
          ivoryVeilRef.current,
          invitationCardRef.current,
        ],
        { opacity: 0, pointerEvents: "none" },
      );
      return;
    }

    const ctx = gsap.context(() => {
      // -------------------------------------------------------------
      // PART A: Auto-Playing Master Opening Timeline (0.0s - 3.5s)
      // -------------------------------------------------------------
      const masterIntro = gsap.timeline({ defaults: { ease: "power2.out" } });

      // Sub-timeline 1: Misty sky & small temple shikhara emergence (0 - 1.5s)
      const templeTL = gsap.timeline();
      templeTL
        .fromTo(
          skyRef.current,
          { opacity: 0.4, scale: 1.05 },
          { opacity: 1, scale: 1, duration: 1.4, ease: "power1.out" },
          0,
        )
        .fromTo(
          shikharaIntroRef.current,
          { yPercent: 62, scale: 0.86, opacity: 0 },
          { yPercent: 0, scale: 1, opacity: 1, duration: 1.45, ease: "power3.out" },
          0.12,
        )
        .fromTo(
          [floralLeftRef.current, floralRightRef.current],
          { y: -32, opacity: 0, scale: 0.94 },
          { y: 0, opacity: 1, scale: 1, duration: 1.15, ease: "power2.out" },
          0.25,
        );

      // Descend individual brass bells smoothly at staggered heights
      const bellItems = stage.querySelectorAll(".opening-bell-item");
      templeTL.fromTo(
        bellItems,
        { yPercent: -68, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1.25,
          stagger: 0.14,
          ease: "power2.out",
        },
        0.38,
      );

      // Sub-timeline 2: Couple names reveal above temple (1.5s - 3.5s)
      const nameParts = stage.querySelectorAll(".opening-name-part");
      const namesTL = gsap.timeline();
      namesTL
        .fromTo(
          nameParts,
          { y: 22, opacity: 0, scale: 1.04 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 1.25,
            stagger: 0.22,
            ease: "power2.out",
          },
          0,
        )
        .fromTo(
          scrollHintRef.current,
          { y: 12, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: "power1.out" },
          0.95,
        );

      masterIntro.add(templeTL, 0).add(namesTL, 1.45);

      // -------------------------------------------------------------
      // PART B: Scroll-Driven Cinematic Camera Journey (Scenes 03-07)
      // -------------------------------------------------------------
      // Initial hidden states for downstream scenes
      gsap.set(grandTempleRef.current, { opacity: 0, scale: 0.84, yPercent: 8 });
      gsap.set(pathwayRef.current, { opacity: 0, scale: 0.86, yPercent: 12 });
      gsap.set(gardenLeftRef.current, { opacity: 0, xPercent: -16, scale: 0.94 });
      gsap.set(gardenRightRef.current, { opacity: 0, xPercent: 16, scale: 0.94 });
      gsap.set(plantersLeftRef.current, { opacity: 0, x: -36, y: 18, scale: 0.9 });
      gsap.set(plantersRightRef.current, { opacity: 0, x: 36, y: 18, scale: 0.9 });
      gsap.set(brideRef.current, { opacity: 0, y: 28, scale: 0.94 });
      gsap.set(groomRef.current, { opacity: 0, y: 28, scale: 0.94 });
      gsap.set(ivoryVeilRef.current, { opacity: 0 });
      gsap.set(invitationCardRef.current, {
        opacity: 0,
        y: 54,
        scale: 0.88,
        pointerEvents: "none",
      });

      const journeyTL = gsap.timeline({
        scrollTrigger: {
          trigger: track,
          start: "top top",
          end: "bottom bottom",
          scrub: 1.1,
          pin: stage,
          anticipatePin: 1,
        },
      });

      // Scene 03 (0.00 -> 0.25): Transform small shikhara into Grand Sandstone Temple
      journeyTL
        .to(
          [namesScrollRef.current, decorScrollRef.current],
          { y: -42, opacity: 0, duration: 0.16, ease: "power1.inOut" },
          0,
        )
        .to(
          shikharaScrollRef.current,
          { scale: 1.18, yPercent: -6, opacity: 0, duration: 0.22, ease: "power2.inOut" },
          0.03,
        )
        .to(
          grandTempleRef.current,
          { opacity: 1, scale: 1, yPercent: 0, duration: 0.24, ease: "power2.out" },
          0.06,
        );

      // Scene 04 & 05 (0.20 -> 0.46): Symmetrical Garden, Planters, Pathway & Couple Walking
      journeyTL
        .to(
          pathwayRef.current,
          { opacity: 1, scale: 1, yPercent: 0, duration: 0.22, ease: "power2.out" },
          0.18,
        )
        .to(
          gardenLeftRef.current,
          { opacity: 1, xPercent: 0, scale: 1, duration: 0.22, ease: "power2.out" },
          0.2,
        )
        .to(
          gardenRightRef.current,
          { opacity: 1, xPercent: 0, scale: 1, duration: 0.22, ease: "power2.out" },
          0.2,
        )
        .to(
          [plantersLeftRef.current, plantersRightRef.current],
          { opacity: 1, x: 0, y: 0, scale: 1, duration: 0.2, ease: "power2.out" },
          0.24,
        )
        .to(
          [brideRef.current, groomRef.current],
          { opacity: 1, y: 0, scale: 1, duration: 0.18, ease: "power2.out" },
          0.27,
        )
        // Couple walks gently forward along pathway toward the temple staircase
        .to(
          brideRef.current,
          { y: -26, x: 6, scale: 0.82, duration: 0.24, ease: "none" },
          0.42,
        )
        .to(
          groomRef.current,
          { y: -26, x: -6, scale: 0.82, duration: 0.24, ease: "none" },
          0.42,
        );

      // Scene 06 (0.46 -> 0.80): Cinematic Forward Camera Dolly Along Central Pathway
      journeyTL
        .to(
          grandTempleRef.current,
          { scale: 1.28, yPercent: -10, opacity: 0, duration: 0.28, ease: "power1.in" },
          0.46,
        )
        .to(
          gardenLeftRef.current,
          { xPercent: -58, scale: 1.65, opacity: 0, duration: 0.3, ease: "power1.inOut" },
          0.46,
        )
        .to(
          gardenRightRef.current,
          { xPercent: 58, scale: 1.65, opacity: 0, duration: 0.3, ease: "power1.inOut" },
          0.46,
        )
        .to(
          plantersLeftRef.current,
          { x: -190, y: 60, scale: 1.85, opacity: 0, duration: 0.26, ease: "power1.in" },
          0.47,
        )
        .to(
          plantersRightRef.current,
          { x: 190, y: 60, scale: 1.85, opacity: 0, duration: 0.26, ease: "power1.in" },
          0.47,
        )
        .to(
          [brideRef.current, groomRef.current],
          { opacity: 0, scale: 0.68, y: -42, duration: 0.2, ease: "power1.in" },
          0.54,
        )
        .to(
          pathwayRef.current,
          { scale: 3.3, yPercent: 18, duration: 0.34, ease: "power2.inOut" },
          0.46,
        );

      // Scene 07 (0.74 -> 1.00): White Pathway Transforms Into Scalloped Ivory Invitation Card
      journeyTL
        .to(
          ivoryVeilRef.current,
          { opacity: 1, duration: 0.18, ease: "power1.out" },
          0.72,
        )
        .to(
          invitationCardRef.current,
          { opacity: 1, y: 0, scale: 1, pointerEvents: "auto", duration: 0.24, ease: "power2.out" },
          0.76,
        );
    }, trackRef);

    return () => ctx.revert();
  }, []);

  const { couple, hero, images, invitation, location, site, venueSection, weddingDate } =
    wedding;
  const { opening } = images;

  return (
    <section id="home" aria-labelledby="hero-couple-names" className="relative bg-paper">
      {/* Scroll track driving pinned 7-scene cinematic camera journey */}
      <div ref={trackRef} className="relative h-[380svh]">
        <div ref={stageRef} className="opening-stage">
          {/* Layer 1: Pale Cloudy Sky & Misty Distant Mountains */}
          <div ref={skyRef} className="opening-sky-wash pointer-events-none absolute inset-0 z-0">
            <Image
              src={opening.mistyMountains.src}
              alt={opening.mistyMountains.alt}
              fill
              priority
              sizes="100vw"
              className="opening-cloud-drift object-cover object-center opacity-95"
            />
          </div>

          {/* Layer 2: Scene 01 Small Sandstone Temple Shikhara + Independent Saffron Flag */}
          <div
            ref={shikharaScrollRef}
            className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex justify-center"
          >
            <div
              ref={shikharaIntroRef}
              className="relative w-[95vw] max-w-[440px] sm:w-[min(74vw,66svh)] sm:max-w-none lg:w-[min(52vw,76svh)]"
            >
              {/* Fluttering Saffron Temple Flag anchored to spire */}
              <div
                aria-hidden="true"
                className="saffron-flag-flutter absolute -top-[13%] left-[50.05%] z-20 w-[6.2%] -translate-x-[16%]"
              >
                <Image
                  src={opening.saffronFlag.src}
                  alt=""
                  width={opening.saffronFlag.width}
                  height={opening.saffronFlag.height}
                  priority
                  className="h-auto w-full"
                />
              </div>
              <Image
                src={opening.shikharaSmall.src}
                alt={opening.shikharaSmall.alt}
                width={opening.shikharaSmall.width}
                height={opening.shikharaSmall.height}
                priority
                className="relative z-10 h-auto w-full"
              />
            </div>
          </div>

          {/* Layer 3: Scene 03 Grand Symmetrical Sandstone Temple */}
          <div
            ref={grandTempleRef}
            className="pointer-events-none absolute inset-0 z-[12] flex items-end justify-center"
          >
            <div className="relative h-[78svh] w-full max-w-[1440px]">
              <Image
                src={opening.grandTemple.src}
                alt={opening.grandTemple.alt}
                fill
                sizes="100vw"
                className="object-contain object-bottom sm:object-cover sm:object-bottom"
              />
            </div>
          </div>

          {/* Layer 4: Scene 05 Symmetrical Left & Right Garden Wings */}
          <div
            ref={gardenLeftRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-[14] w-[42vw] max-w-[520px]"
          >
            <Image
              src={opening.gardenWingLeft.src}
              alt=""
              fill
              sizes="42vw"
              className="object-cover object-left-bottom"
            />
          </div>
          <div
            ref={gardenRightRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-[14] w-[42vw] max-w-[520px]"
          >
            <Image
              src={opening.gardenWingRight.src}
              alt=""
              fill
              sizes="42vw"
              className="object-cover object-right-bottom"
            />
          </div>

          {/* Layer 5: Scene 05 Central Ivory Stone Perspective Pathway */}
          <div
            ref={pathwayRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-[15] flex justify-center"
          >
            <div className="relative h-[44svh] w-[96vw] max-w-[840px] sm:h-[46svh]">
              <Image
                src={opening.ivoryPathway.src}
                alt=""
                fill
                sizes="96vw"
                className="object-cover object-bottom"
              />
            </div>
          </div>

          {/* Layer 6: Independent Symmetrical Terracotta Flower Planters */}
          <div
            ref={plantersLeftRef}
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[3%] left-[12%] z-[16] hidden w-[88px] sm:block lg:left-[22%] lg:w-[116px]"
          >
            <Image
              src={opening.terracottaPlanter.src}
              alt=""
              width={opening.terracottaPlanter.width}
              height={opening.terracottaPlanter.height}
              className="h-auto w-full"
            />
          </div>
          <div
            ref={plantersRightRef}
            aria-hidden="true"
            className="pointer-events-none absolute right-[12%] bottom-[3%] z-[16] hidden w-[88px] sm:block lg:right-[22%] lg:w-[116px]"
          >
            <Image
              src={opening.terracottaPlanter.src}
              alt=""
              width={opening.terracottaPlanter.width}
              height={opening.terracottaPlanter.height}
              className="h-auto w-full -scale-x-100"
            />
          </div>

          {/* Layer 7: Scene 04 Independent Bride (Left) & Groom (Right) Viewed From Behind */}
          <div
            ref={brideRef}
            className="pointer-events-none absolute bottom-[8%] left-1/2 z-[18] w-[64px] -translate-x-[102%] sm:w-[78px] lg:w-[88px]"
          >
            <Image
              src={opening.brideBack.src}
              alt={opening.brideBack.alt}
              width={opening.brideBack.width}
              height={opening.brideBack.height}
              className="h-auto w-full"
            />
          </div>
          <div
            ref={groomRef}
            className="pointer-events-none absolute bottom-[8%] left-1/2 z-[18] w-[54px] translate-x-[4%] sm:w-[66px] lg:w-[74px]"
          >
            <Image
              src={opening.groomBack.src}
              alt={opening.groomBack.alt}
              width={opening.groomBack.width}
              height={opening.groomBack.height}
              className="h-auto w-full"
            />
          </div>

          {/* Layer 8: Scene 01 Corner Floral Decorations & Independently Descending Brass Bells */}
          <div ref={decorScrollRef} aria-hidden="true" className="pointer-events-none absolute inset-0 z-20">
            {/* Upper-Left Floral Arrangement */}
            <div
              ref={floralLeftRef}
              className="absolute -top-2 -left-4 w-[42vw] max-w-[340px] sm:w-[30vw]"
            >
              <Image
                src={opening.floralCorner.src}
                alt=""
                width={opening.floralCorner.width}
                height={opening.floralCorner.height}
                priority
                className="h-auto w-full -scale-x-100"
              />
            </div>

            {/* Upper-Right Floral Arrangement */}
            <div
              ref={floralRightRef}
              className="absolute -top-2 -right-4 w-[42vw] max-w-[340px] sm:w-[30vw]"
            >
              <Image
                src={opening.floralCorner.src}
                alt=""
                width={opening.floralCorner.width}
                height={opening.floralCorner.height}
                priority
                className="h-auto w-full"
              />
            </div>

            {/* Hanging Brass Bells (Left Edge - staggered heights) */}
            <div ref={bellsLeftRef} className="absolute top-0 left-[2%] sm:left-[4%]">
              <div className="opening-bell-item bell-swing-a w-[34px] sm:w-[44px]">
                <Image
                  src={opening.brassBell.src}
                  alt=""
                  width={opening.brassBell.width}
                  height={opening.brassBell.height}
                  priority
                  className="h-auto w-full"
                />
              </div>
              <div className="opening-bell-item bell-swing-b absolute top-0 left-[44px] hidden w-[28px] sm:block sm:left-[62px] sm:w-[34px]">
                <Image
                  src={opening.brassBell.src}
                  alt=""
                  width={opening.brassBell.width}
                  height={opening.brassBell.height}
                  priority
                  className="h-auto w-full"
                />
              </div>
            </div>

            {/* Hanging Brass Bells (Right Edge - staggered heights) */}
            <div ref={bellsRightRef} className="absolute top-0 right-[2%] sm:right-[4%]">
              <div className="opening-bell-item bell-swing-b w-[34px] sm:w-[44px]">
                <Image
                  src={opening.brassBell.src}
                  alt=""
                  width={opening.brassBell.width}
                  height={opening.brassBell.height}
                  priority
                  className="h-auto w-full"
                />
              </div>
              <div className="opening-bell-item bell-swing-a absolute top-0 right-[44px] hidden w-[28px] sm:block sm:right-[62px] sm:w-[34px]">
                <Image
                  src={opening.brassBell.src}
                  alt=""
                  width={opening.brassBell.width}
                  height={opening.brassBell.height}
                  priority
                  className="h-auto w-full"
                />
              </div>
            </div>
          </div>

          {/* Layer 9: Scene 02 Couple Name Reveal Above Temple */}
          <div
            ref={namesScrollRef}
            className="pointer-events-none absolute inset-x-0 top-[11svh] z-30 flex justify-center px-4 sm:top-[12svh]"
          >
            <div ref={namesIntroRef} className="flex max-w-xl flex-col items-center text-center">
              <p className="opening-name-part font-caps text-[10px] tracking-[0.26em] text-cocoa/80 sm:text-xs">
                {hero.preface}
              </p>

              <h1
                id="hero-couple-names"
                className="mt-2 flex flex-col items-center font-display text-[clamp(2.4rem,6.4vw,4.3rem)] font-medium leading-[0.98] tracking-[0.04em] text-terracotta"
              >
                <span className="opening-name-part">{couple.partnerOne.firstName}</span>
                <span className="opening-name-part my-0.5 font-script text-[0.58em] font-normal tracking-normal text-gold">
                  {hero.connectorWord}
                </span>
                <span className="opening-name-part">{couple.partnerTwo.firstName}</span>
              </h1>

              <a
                ref={scrollHintRef}
                href="#invitation-card"
                onClick={(event) => {
                  event.preventDefault();
                  const track = trackRef.current;
                  if (!track) return;
                  const targetTop =
                    track.getBoundingClientRect().top +
                    window.scrollY +
                    track.offsetHeight -
                    window.innerHeight;
                  const prefersReduced = window.matchMedia(
                    "(prefers-reduced-motion: reduce)",
                  ).matches;
                  if (prefersReduced) {
                    document
                      .getElementById("courtyard")
                      ?.scrollIntoView({ behavior: "auto" });
                    return;
                  }
                  window.scrollTo({
                    top: Math.max(0, targetTop),
                    behavior: "smooth",
                  });
                }}
                className="pointer-events-auto mt-4 font-caps text-[10px] uppercase tracking-[0.26em] text-cocoa/75 underline decoration-gold/60 underline-offset-4 transition hover:text-terracotta"
              >
                {hero.scrollLabel}
              </a>
            </div>
          </div>

          {/* Layer 10: Scene 07 Warm Ivory Pathway Veil -> Scalloped Arch Invitation Card */}
          <div
            ref={ivoryVeilRef}
            aria-hidden="true"
            className="paper-grain pointer-events-none absolute inset-0 z-[34] bg-paper"
          />

          <div
            id="invitation-card"
            ref={invitationCardRef}
            className="absolute inset-0 z-[35] flex items-center justify-center px-4 py-6"
          >
            <div className="scalloped-arch-card w-full max-w-xl text-center">
              <div className="scalloped-arch-card__double-border" aria-hidden="true" />
              <div className="relative z-10">
                <div className="mx-auto mb-2.5 w-20 sm:w-24">
                  <Image
                    src={images.ganeshaEmblem.src}
                    alt={images.ganeshaEmblem.alt}
                    width={images.ganeshaEmblem.width}
                    height={images.ganeshaEmblem.height}
                    className="h-auto w-full"
                  />
                </div>

                <p className="font-caps text-[10px] tracking-[0.24em] text-gold">
                  {invitation.invocation}
                </p>

                <h2 className="mt-3 font-display text-xl font-medium text-cocoa sm:text-2xl">
                  {couple.partnerOne.parents}
                </h2>

                <p className="mx-auto mt-2 max-w-md font-body text-sm italic leading-relaxed text-cocoa/85 sm:text-base">
                  {invitation.inviteLine}
                </p>

                <div className="my-4 flex flex-col items-center">
                  <p className="font-display text-3xl font-medium tracking-[0.03em] text-terracotta sm:text-4xl">
                    {couple.partnerOne.firstName}
                  </p>
                  <span className="font-script text-2xl text-gold">
                    {hero.connectorWord}
                  </span>
                  <p className="font-display text-3xl font-medium tracking-[0.03em] text-terracotta sm:text-4xl">
                    {couple.partnerTwo.firstName}
                  </p>
                </div>

                <p className="font-caps text-[9px] uppercase tracking-[0.24em] text-cocoa/75">
                  {invitation.daughterOfLabel}
                </p>
                <p className="mt-0.5 font-display text-lg font-medium text-cocoa sm:text-xl">
                  {couple.partnerTwo.parents}
                </p>

                <div className="mx-auto my-4 h-px w-28 bg-gradient-to-r from-transparent via-gold/65 to-transparent" />

                <p className="font-caps text-[10px] uppercase tracking-[0.22em] text-gold">
                  {invitation.dateLabel}
                </p>
                <p className="mt-1 font-display text-lg text-cocoa sm:text-xl">
                  {formatLongDate(weddingDate, site)} · {formatTime(weddingDate, site)}
                </p>
                <p className="mt-0.5 font-body text-sm italic text-cocoa/80">
                  {venueSection.venue.name}, {location}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
