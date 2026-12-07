import Image from "next/image";

export default function WelcomeMessage() {
  return (
    <section
      aria-labelledby="wedding-welcome-title"
      className="wedding-welcome w-full text-center lg:pt-40  hidden lg:block"
    >
      <Image
        src="/images/ornaments/ornate-mehndi-namaste-hands.png"
        alt="Mehndi-decorated hands joined in a namaste greeting"
        width={1536}
        height={1024}
        className="mx-auto h-auto w-32 object-contain sm:w-40 md:w-64"
        style={{ mixBlendMode: "screen" }}
      />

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
    </section>
  );
}
