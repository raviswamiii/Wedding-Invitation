"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { wedding } from "@/data/wedding";

const defaultVenueImage = "/images/venue/palace-garden-arch.png";
const venueImageStorageKey = "template3.venue-image.v2";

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

function VenueLotus() {
  return (
    <svg
      aria-hidden="true"
      className="h-6 w-7 text-[#a8772e]"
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

function SaveDateLink() {
  return (
    <a
      href="#wedding-countdown"
      className="relative isolate inline-flex min-h-[78px] w-[min(76vw,430px)] items-center justify-center px-10 py-5 font-display text-[clamp(1.15rem,2.5vw,1.6rem)] font-semibold text-[#fff5df]"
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
      <span className="relative z-10 flex items-center gap-3">
        Save the Date
        <VenueLotus />
      </span>
    </a>
  );
}

export default function WeddingVenue() {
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

  function resetVenueImage() {
    setVenueImage(defaultVenueImage);
    setImageMessage("Restored the default image.");
    try {
      window.localStorage.removeItem(venueImageStorageKey);
    } catch {
      setImageMessage("Default image restored for this visit.");
    }
  }

  return (
    <section
      id="wedding-venue"
      aria-labelledby="wedding-venue-heading"
      className="invitation-reveal relative w-[92vw] max-w-[1000px] text-center"
    >
      <div className="flex items-center justify-center" aria-hidden="true">
        <VenueLotus />
      </div>

      <div className="mt-1 flex items-center gap-3 sm:gap-5">
        <span className="relative h-px flex-1 bg-gradient-to-r from-transparent via-[#a8772e] to-[#a8772e] after:absolute after:right-0 after:top-1/2 after:h-1 after:w-1 after:-translate-y-1/2 after:rotate-45 after:bg-[#a8772e] after:content-['']" />
        <h2
          id="wedding-venue-heading"
          className="whitespace-nowrap font-display text-[clamp(0.55rem,2.6vw,1.2rem)] font-semibold uppercase tracking-[0.24em] text-[#7e351b]"
        >
          Venue
        </h2>
        <span className="relative h-px flex-1 scale-x-[-1] bg-gradient-to-r from-transparent via-[#a8772e] to-[#a8772e] after:absolute after:right-0 after:top-1/2 after:h-1 after:w-1 after:-translate-y-1/2 after:rotate-45 after:bg-[#a8772e] after:content-['']" />
      </div>

      <div
        className="relative left-1/2 mt-5 aspect-[2153/730] -translate-x-1/2 sm:mt-7"
        style={{ width: "min(calc(100% + 12rem), 100vw)" }}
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
      </div>

      <div className="mt-2 flex items-center justify-center gap-4 font-body text-xs text-[#7e351b] sm:justify-end">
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
          className="underline decoration-[#b78b53]/70 underline-offset-4"
          onClick={() => uploadRef.current?.click()}
        >
          Change image
        </button>
        <button
          type="button"
          className="underline decoration-[#b78b53]/70 underline-offset-4"
          onClick={resetVenueImage}
        >
          Restore default
        </button>
      </div>
      <p className="mt-1 min-h-4 font-body text-[11px] text-[#8b7059]" aria-live="polite">
        {imageMessage}
      </p>

      <h3 className="mt-4 font-display text-[clamp(1.8rem,4.8vw,3.5rem)] font-medium leading-tight text-[#793719] sm:mt-5">
        {venue.name}
      </h3>

      <p className="mx-auto mt-2 max-w-[900px] font-body text-[clamp(1rem,2.2vw,1.55rem)] font-medium leading-snug text-[#793719] sm:mt-3">
        {venue.address}
      </p>

      <div className="mt-5 sm:mt-7">
        <SaveDateLink />
      </div>
    </section>
  );
}
