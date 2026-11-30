"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { RingBoxOpening } from "@/components/sections/RingBoxOpening";

export function InvitationExperience({ children }: { children: ReactNode }) {
  const [dismissed, setDismissed] = useState(false);
  const pageRef = useRef<HTMLDivElement>(null);
  const previousOverflow = useRef<string | null>(null);

  useEffect(() => {
    document.documentElement.classList.add("motion-ready");
    return () => document.documentElement.classList.remove("motion-ready");
  }, []);

  useEffect(() => {
    if (!dismissed) {
      previousOverflow.current = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return;
    }
    if (previousOverflow.current !== null) {
      document.body.style.overflow = previousOverflow.current;
      previousOverflow.current = null;
      window.requestAnimationFrame(() => {
        pageRef.current?.querySelector<HTMLElement>("#main")?.focus();
      });
    }
  }, [dismissed]);

  useEffect(
    () => () => {
      if (previousOverflow.current !== null)
        document.body.style.overflow = previousOverflow.current;
    },
    [],
  );

  const completeOpening = useCallback(() => setDismissed(true), []);

  return (
    <>
      <div ref={pageRef} aria-hidden={!dismissed} inert={!dismissed}>
        {children}
      </div>
      {!dismissed ? (
        <RingBoxOpening onComplete={completeOpening} />
      ) : null}
    </>
  );
}
