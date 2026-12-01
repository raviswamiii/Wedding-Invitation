"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { InvitationCover } from "@/components/layout/InvitationCover";

/**
 * Keeps the main Hero & invitation mounted and visible behind the full-screen envelope cover
 * (while scroll-locked and inert) so the Hero is revealed directly as the envelope opens.
 */
export function InvitationExperience({ children }: { children: ReactNode }) {
  const [opened, setOpened] = useState(false);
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
    window.requestAnimationFrame(() =>
      pageRef.current?.querySelector<HTMLElement>("#main")?.focus(),
    );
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

  const handleOpened = useCallback(() => {
    setOpened(true);
  }, []);

  return (
    <>
      <div
        ref={pageRef}
        className={`invitation-page${opened ? " is-open" : ""}`}
        aria-hidden={!opened}
        inert={!opened}
      >
        {children}
      </div>
      {!opened && <InvitationCover onOpened={handleOpened} />}
    </>
  );
}
