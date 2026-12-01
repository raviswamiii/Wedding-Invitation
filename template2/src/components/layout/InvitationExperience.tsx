"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { InvitationCover } from "@/components/layout/InvitationCover";

export function InvitationExperience({ children }: { children: ReactNode }) {
  const [opened, setOpened] = useState(false);
  const timerRef = useRef<number | null>(null);
  const previousOverflow = useRef<string | null>(null);
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.documentElement.classList.add("motion-ready");
    if (opened) document.body.classList.add("invitation-is-open");
    else document.body.classList.remove("invitation-is-open");
    return () => {
      document.documentElement.classList.remove("motion-ready");
      document.body.classList.remove("invitation-is-open");
    };
  }, [opened]);

  useEffect(() => {
    if (!opened) return;
    window.requestAnimationFrame(() => pageRef.current?.querySelector<HTMLElement>("#main")?.focus());
  }, [opened]);

  useEffect(() => {
    if (!opened) {
      previousOverflow.current = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        if (previousOverflow.current !== null) {
          document.body.style.overflow = previousOverflow.current;
          previousOverflow.current = null;
        }
      };
    }
    return undefined;
  }, [opened]);

  useEffect(() => () => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
  }, []);

  const beginOpening = useCallback(() => {
    const duration = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 80 : 1850;
    timerRef.current = window.setTimeout(() => setOpened(true), duration);
  }, []);

  return (
    <>
      <div ref={pageRef} className={`invitation-page${opened ? " is-visible" : ""}`} aria-hidden={!opened} inert={!opened}>
        {children}
      </div>
      {!opened && <InvitationCover onOpen={beginOpening} />}
    </>
  );
}
