"use client";

import { MotionConfig } from "motion/react";
import {
  createContext,
  use,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { wedding } from "@/data/wedding";

interface IntroState {
  /** True once the guest has opened (or skipped) the envelope. */
  opened: boolean;
  open: () => void;
  musicOn: boolean;
  /** Must be called from a tap or click, because browsers block sound until then. */
  startMusic: () => void;
  toggleMusic: () => void;
}

const IntroContext = createContext<IntroState | null>(null);

export function IntroProvider({ children }: { children: ReactNode }) {
  const [opened, setOpened] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeRef = useRef<number | null>(null);
  const musicOnRef = useRef(false);

  useEffect(() => {
    musicOnRef.current = musicOn;
  }, [musicOn]);

  const open = useCallback(() => setOpened(true), []);

  const fadeIn = useCallback((audio: HTMLAudioElement) => {
    if (fadeRef.current !== null) window.clearInterval(fadeRef.current);
    const target = wedding.music.volume;
    fadeRef.current = window.setInterval(() => {
      audio.volume = Math.min(target, audio.volume + target / 25);
      if (audio.volume >= target && fadeRef.current !== null) {
        window.clearInterval(fadeRef.current);
        fadeRef.current = null;
      }
    }, 100);
  }, []);

  const startMusic = useCallback(() => {
    let audio = audioRef.current;
    if (!audio) {
      audio = new Audio(wedding.music.src);
      audio.loop = true;
      audioRef.current = audio;
    }
    const current = audio;
    current.volume = 0;
    current
      .play()
      .then(() => {
        setMusicOn(true);
        fadeIn(current);
      })
      .catch(() => setMusicOn(false));
  }, [fadeIn]);

  const toggleMusic = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || audio.paused) {
      startMusic();
      return;
    }
    audio.pause();
    setMusicOn(false);
  }, [startMusic]);

  // Pause when the tab is hidden, resume when the guest comes back.
  useEffect(() => {
    const onVisibility = () => {
      const audio = audioRef.current;
      if (!audio) return;
      if (document.hidden) audio.pause();
      else if (musicOnRef.current) void audio.play().catch(() => undefined);
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      if (fadeRef.current !== null) window.clearInterval(fadeRef.current);
      audioRef.current?.pause();
    };
  }, []);

  const value = useMemo(
    () => ({ opened, open, musicOn, startMusic, toggleMusic }),
    [opened, open, musicOn, startMusic, toggleMusic],
  );

  return (
    <MotionConfig reducedMotion="user">
      <IntroContext value={value}>{children}</IntroContext>
    </MotionConfig>
  );
}

export function useIntro(): IntroState {
  const context = use(IntroContext);
  if (!context) throw new Error("useIntro must be used inside IntroProvider");
  return context;
}
