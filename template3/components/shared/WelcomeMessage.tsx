import Image from "next/image";
import { wedding } from "@/data/wedding";

export default function WelcomeMessage() {
  const { couple, hero } = wedding;

  return (
    <section
      aria-label="Wedding Welcome Message"
      className="wedding-welcome w-full text-center sm:top-[45vh] lg:top-0 border"
    >
      {/* Sacred preface above namaste emblem on mobile through md */}
      <p className="wedding-welcome__preface mb-2 font-body text-[clamp(0.75rem,2.6vw,0.95rem)] tracking-wide text-[#9a6333] lg:hidden">
        {hero.preface}
      </p>

      <Image
        src="/images/ornaments/ornate-mehndi-namaste-hands.png"
        alt="Mehndi-decorated hands joined in a namaste greeting"
        width={1536}
        height={1024}
        className="wedding-welcome__hands mx-auto h-auto w-28 object-contain sm:w-36 md:w-52 lg:w-64"
        style={{ mixBlendMode: "screen" }}
      />

      {/* Longer traditional family invitation for mobile through md screens */}
      <div className="wedding-welcome__copy mx-auto mt-3 max-w-md px-2 text-center lg:hidden">
        <p className="wedding-welcome__verse font-body text-[clamp(0.74rem,2.6vw,0.98rem)] leading-relaxed text-[#793719]">
          वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ ।
          <br />
          निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥
        </p>

        <h2 className="wedding-welcome__blessing mt-2 font-display text-[clamp(0.9rem,3.2vw,1.2rem)] font-bold text-[#6e2d14]">
          With The Heavenly Blessings From
        </h2>

        <p className="wedding-welcome__parents wedding-welcome__parents--intro mt-1.5 font-display text-[clamp(0.76rem,2.7vw,1rem)] leading-snug text-[#793719]">
          {couple.partnerOne.parents}
          <br />
          {couple.partnerTwo.parents}
        </p>

        <p className="wedding-welcome__invitation mt-2 font-display text-[clamp(0.92rem,3.3vw,1.25rem)] font-semibold leading-snug text-[#6e2d14]">
          With immense joy and happiness, the {couple.partnerOne.lastName} Family
          invites you and your family to celebrate the wedding of their beloved
          son
        </p>

        <p className="wedding-welcome__partner-name mt-3 font-hero text-[clamp(2.4rem,9.5vw,3.8rem)] font-semibold leading-none tracking-[-0.015em] text-[#a95228]">
          {couple.partnerOne.firstName}
        </p>

        <p className="wedding-welcome__parents wedding-welcome__parents--partner mt-2 font-display text-[clamp(0.76rem,2.6vw,0.98rem)] leading-snug text-[#793719]">
          S/o. {couple.partnerOne.parents}
        </p>

        <p className="wedding-welcome__with font-display text-[clamp(1.2rem,4.2vw,1.7rem)] italic text-[#b16136]">
          with
        </p>

        <p className="wedding-welcome__partner-name font-hero text-[clamp(2.4rem,9.5vw,3.8rem)] font-semibold leading-none tracking-[-0.015em] text-[#a95228]">
          {couple.partnerTwo.firstName}
        </p>

        <p className="wedding-welcome__parents wedding-welcome__parents--partner mt-2 font-display text-[clamp(0.76rem,2.6vw,0.98rem)] leading-snug text-[#793719]">
          D/o. {couple.partnerTwo.parents}
        </p>
      </div>

      {/* Short welcome message from lg screens upward */}
      <div className="hidden lg:block">
        <h2
          id="wedding-welcome-title"
          className="mt-10 font-display text-[clamp(0.55rem,2.6vw,1.2rem)] font-semibold uppercase leading-tight tracking-[0.24em] text-[#7e351b]"
        >
          Welcome to Our Wedding
        </h2>

        <p className="mx-auto mt-3 max-w-xl font-body text-[clamp(1rem,3vw,1.5rem)] leading-relaxed text-[#793719]">
          With hearts full of joy, we welcome you to celebrate our love and the
          beginning of our forever. Thank you for being part of our special day.
        </p>
      </div>
    </section>
  );
}
