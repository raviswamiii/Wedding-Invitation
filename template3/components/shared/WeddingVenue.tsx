"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { wedding } from "@/data/wedding";
import InvitationDivider from "./InvitationDivider";

const defaultVenueImage = "/images/venue/palace-garden-arch.png";
const venueImageStorageKey = "template3.venue-image.v2";

function VenueLotus({ isMobile = false }: { isMobile?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      className={
        isMobile
          ? "h-4 w-5 text-[#a8772e] sm:h-5 sm:w-6 lg:h-6 lg:w-7"
          : "h-6 w-7 text-[#a8772e]"
      }
      viewBox="0 0 40 32"
      fill="none"
    >
      <path
        d="M20 5c-2 6-5 9-11 11 3 5 7 6 11 4-4 2-7 5-8 8 4 1 7-1 8-4 1 3 4 5 8 4-1-3-4-6-8-8 4 2 8 1 11-4-6-2-9-5-11-11Z"
        fill="currentColor"
        stroke="currentColor"
        strokeLinejoin="round"
        strokeWidth="1.2"
      />
      <path d="M10 28h20" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

async function prepareVenueImage(file: File) {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, 1800 / bitmap.width, 1000 / bitmap.height);
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);

  const context = canvas.getContext("2d");
  if (!context) {
    bitmap.close();
    throw new Error("Unable to process this image.");
  }

  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();

  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, "image/webp", 0.86),
  );
  if (!blob) throw new Error("Unable to process this image.");

  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () =>
      typeof reader.result === "string"
        ? resolve(reader.result)
        : reject(new Error("Unable to read this image."));
    reader.onerror = () => reject(new Error("Unable to read this image."));
    reader.readAsDataURL(blob);
  });
}

function SaveDateLink({ isMobile = false }: { isMobile?: boolean }) {
  return (
    <a
      href={isMobile ? "#wedding-countdown-mobile" : "#wedding-countdown"}
      className={
        isMobile
          ? "relative isolate inline-flex min-h-[46px] w-[min(54vw,220px)] items-center justify-center px-5 py-2.5 font-display text-[0.92rem] font-semibold text-[#fff5df] sm:min-h-[58px] sm:w-[min(56vw,320px)] sm:px-7 sm:py-3.5 sm:text-[1.15rem]"
          : "relative isolate inline-flex min-h-[78px] w-[min(76vw,430px)] items-center justify-center px-10 py-5 font-display text-[clamp(1.15rem,2.5vw,1.6rem)] font-semibold text-[#fff5df]"
      }
    >
      <svg
        aria-hidden="true"
        className="inset-0 h-full w-full"
        style={{ position: "absolute" }}
        viewBox="0 0 440 90"
        preserveAspectRatio="none"
        fill="none"
      >
        <path
          d="M47 5c-12 0-17 4-21 12-11 2-16 9-14 18-7 7-7 17 0 24-2 9 3 16 14 18 4 8 9 12 21 12h346c12 0 17-4 21-12 11-2 16-9 14-18 7-7 7-17 0-24 2-9-3-16-14-18-4-8-9-12-21-12H47Z"
          fill="#985a14"
          stroke="#e1b761"
          strokeWidth="3"
        />
        <path
          d="M48 11c-9 0-13 3-16 10-9 2-12 7-11 14-6 6-6 14 0 20-1 7 2 12 11 14 3 7 7 10 16 10h344c9 0 13-3 16-10 9-2 12-7 11-14 6-6 6-14 0-20 1-7-2-12-11-14-3-7-7-10-16-10H48Z"
          stroke="#f0cf84"
          strokeOpacity="0.8"
          strokeWidth="1.5"
        />
      </svg>
      <span
        className={
          isMobile
            ? "relative z-10 flex items-center gap-2 sm:gap-2.5"
            : "relative z-10 flex items-center gap-3"
        }
      >
        Save the Date
        <VenueLotus isMobile={isMobile} />
      </span>
    </a>
  );
}

export default function WeddingVenue({
  variant = "desktop",
}: {
  variant?: "desktop" | "mobile";
}) {
  const isMobileOverlay = variant === "mobile";
  const headingId = isMobileOverlay
    ? "wedding-venue-heading-mobile"
    : "wedding-venue-heading";
  const { venue } = wedding.venueSection;
  const uploadRef = useRef<HTMLInputElement>(null);
  const [venueImage, setVenueImage] = useState(defaultVenueImage);
  const [imageMessage, setImageMessage] = useState("");

  useEffect(() => {
    try {
      const savedImage = window.localStorage.getItem(venueImageStorageKey);
      if (savedImage) setVenueImage(savedImage);
    } catch {
      setImageMessage("Image choices are available for this visit only.");
    }
  }, []);

  async function handleImageChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setImageMessage("Choose an image file.");
      return;
    }

    try {
      const imageData = await prepareVenueImage(file);
      setVenueImage(imageData);
      try {
        window.localStorage.setItem(venueImageStorageKey, imageData);
        setImageMessage("Saved in this browser.");
      } catch {
        setImageMessage("Image changed for this visit; browser storage is full.");
      }
    } catch {
      setImageMessage("Could not load that image. Try a PNG, JPG, or WebP file.");
    }

    event.target.value = "";
  }

  return (
    <section
      id={isMobileOverlay ? "wedding-venue-mobile" : "wedding-venue"}
      aria-labelledby={headingId}
      className={
        isMobileOverlay
          ? "relative w-[92vw] max-w-[1000px] pb-10 text-center lg:hidden"
          : "invitation-reveal relative w-[92vw] max-w-[1000px] text-center  hidden lg:block"
      }
    >
      <InvitationDivider />

      <div className="mt-1 flex items-center gap-3 sm:gap-5">
        <span className="relative h-px flex-1 bg-gradient-to-r from-transparent via-[#a8772e] to-[#a8772e] after:absolute after:right-0 after:top-1/2 after:h-1 after:w-1 after:-translate-y-1/2 after:rotate-45 after:bg-[#a8772e] after:content-['']" />
        <h2
          id={headingId}
          className="whitespace-nowrap font-display text-[clamp(0.55rem,2.6vw,1.2rem)] font-semibold uppercase tracking-[0.24em] text-[#7e351b]"
        >
          Venue
        </h2>
        <span className="relative h-px flex-1 scale-x-[-1] bg-gradient-to-r from-transparent via-[#a8772e] to-[#a8772e] after:absolute after:right-0 after:top-1/2 after:h-1 after:w-1 after:-translate-y-1/2 after:rotate-45 after:bg-[#a8772e] after:content-['']" />
      </div>

      <input
        ref={uploadRef}
        type="file"
        accept="image/png,image/jpeg,image/webp,image/avif"
        className="sr-only"
        aria-label="Choose a venue image"
        onChange={handleImageChange}
      />
      <button
        type="button"
        aria-label="Change venue image"
        className="relative left-1/2 mt-5 block aspect-[2153/730] -translate-x-1/2 cursor-pointer border-0 bg-transparent p-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a8772e] sm:mt-7"
        style={{ width: "min(calc(100% + 20rem), 1200px, 100vw)" }}
        onClick={() => uploadRef.current?.click()}
      >
        <Image
          src={venueImage}
          alt={`${venue.name} venue`}
          fill
          unoptimized
          sizes="(max-width: 1000px) 92vw, 1000px"
          className="object-contain"
          style={{ position: "absolute" }}
        />
      </button>
      <p className="sr-only" aria-live="polite">
        {imageMessage}
      </p>

      <h3 className="mt-8 font-display text-[clamp(1.8rem,4.8vw,3.5rem)] font-medium leading-tight text-[#793719] sm:mt-10">
        {venue.name}
      </h3>

      <p className="mx-auto mt-2 max-w-[900px] font-body text-[clamp(1rem,2.2vw,1.55rem)] font-medium leading-snug text-[#793719] sm:mt-3">
        {venue.address}
      </p>

      <div className="mt-5 sm:mt-7">
        <SaveDateLink isMobile={isMobileOverlay} />
      </div>
    </section>
  );
}
