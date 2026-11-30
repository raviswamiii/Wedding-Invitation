"use client";

import { ReactLenis, useLenis } from "lenis/react";
import { useEffect, type ReactNode } from "react";
import { useIntro } from "@/components/shared/IntroProvider";

/** Keeps smooth scrolling paused while the gates are closed. */
function PauseWhileSealed() {
  const lenis = useLenis();
  const { opened } = useIntro();
  useEffect(() => {
    if (!lenis) return;
    if (opened) lenis.start();
    else lenis.stop();
  }, [lenis, opened]);
  return null;
}

/** Smooth, weighted scrolling for the whole page. Anchor links glide to their section. */
export function SmoothScroll({ children }: { children: ReactNode }) {
  return (
    <ReactLenis
      root
      options={{ lerp: 0.12, wheelMultiplier: 1, anchors: true }}
    >
      <PauseWhileSealed />
      {children}
    </ReactLenis>
  );
}
