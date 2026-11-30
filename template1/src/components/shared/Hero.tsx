import { wedding } from "@/data/wedding";
import { dateParts } from "@/utils/date";
import { HeroScene } from "./HeroScene";

/** Formats the date on the server so the browser shows exactly the same text. */
export function Hero() {
  const { weddingDate, site } = wedding;
  return <HeroScene date={dateParts(weddingDate, site)} />;
}
