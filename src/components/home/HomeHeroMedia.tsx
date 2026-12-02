"use client";

import { useEffect, useRef, useState } from "react";
import { preload } from "react-dom";
import { HomeHeroCanvas } from "@/components/home/HomeHeroCanvas";
import { usePortal } from "@/components/layout/PortalProvider";

export const HERO_VIDEO = {
  src: "/media/hero/welcome.mp4",
  poster: "/media/hero/welcome-poster.webp",
} as const;

type Connection = { saveData?: boolean; effectiveType?: string };

/**
 * Background of the homepage hero: the welcome video (muted, inline, looping) with its first frame
 * as poster, the Three.js light layer and the two scrims that keep the copy readable. The video
 * plays only when motion is allowed and the visitor is not saving data, pauses off screen, and
 * always has a pause/play button (WCAG 2.2.2: moving content longer than five seconds).
 */
export function HomeHeroMedia() {
  preload(HERO_VIDEO.poster, { as: "image", fetchPriority: "high" });
  const video = useRef<HTMLVideoElement | null>(null);
  const userPaused = useRef(false);
  const [playing, setPlaying] = useState(false);
  const isEn = usePortal().locale === "en";
  const copy = isEn
    ? { pause: ["Pause", "Pause welcome video"], play: ["Play", "Play welcome video"] }
    : { pause: ["Jeda", "Jeda video sambutan"], play: ["Putar", "Putar video sambutan"] };
  const [text, label] = playing ? copy.pause : copy.play;

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const connection = (navigator as Navigator & { connection?: Connection }).connection;
    const saving = Boolean(connection?.saveData) || /(^|-)2g$/.test(connection?.effectiveType ?? "");
    if (reduced || saving) userPaused.current = true;

    const sync = () => setPlaying(!v.paused);
    v.addEventListener("play", sync);
    v.addEventListener("pause", sync);
    const visibility = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) v.pause();
      else if (!userPaused.current) {
        v.muted = true;
        v.preload = "auto";
        void v.play().catch(() => setPlaying(false));
      }
    });
    visibility.observe(v);
    return () => {
      visibility.disconnect();
      v.removeEventListener("play", sync);
      v.removeEventListener("pause", sync);
      v.pause();
    };
  }, []);

  const toggle = () => {
    const v = video.current;
    if (!v) return;
    if (v.paused) {
      userPaused.current = false;
      v.muted = true;
      v.preload = "auto";
      void v.play().catch(() => setPlaying(false));
    } else {
      userPaused.current = true;
      v.pause();
    }
  };

  return (
    <>
      <div data-hero-media className="pointer-events-none absolute inset-x-0 top-0 h-[19rem] overflow-hidden sm:h-[82%]">
        <div data-hero-parallax className="absolute inset-0">
          <div data-hero-settle className="absolute inset-0 [transform:scale(1.05)] motion-reduce:[transform:none]">
            <video
              ref={video}
              src={HERO_VIDEO.src}
              poster={HERO_VIDEO.poster}
              width={1280}
              height={720}
              muted
              loop
              playsInline
              preload="none"
              disablePictureInPicture
              disableRemotePlayback
              aria-hidden="true"
              tabIndex={-1}
              className="h-full w-full object-cover object-[60%_30%] sm:object-[30%_30%] lg:object-[30%_24%]"
            />
          </div>
        </div>
        <div data-hero-canvas className="absolute inset-0">
          <HomeHeroCanvas />
        </div>
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(15,23,42,0.06) 0%, rgba(244,241,236,0) 18%, rgba(244,241,236,0.04) 54%, rgba(244,241,236,0.82) 82%, #f4f1ec 100%)",
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-[52%]"
          style={{
            background:
              "radial-gradient(ellipse 52% 85% at 18% 78%, rgba(244,241,236,0.86) 0%, rgba(244,241,236,0.38) 58%, rgba(244,241,236,0) 100%)",
          }}
        />
        {/* 640 px and up: a soft light pool behind the headline, so it never reads over flowers or window frames. */}
        <div
          className="absolute inset-0 hidden sm:block"
          style={{
            background:
              "radial-gradient(ellipse 32% 24% at 17% 50%, rgba(244,241,236,0.78) 0%, rgba(244,241,236,0.45) 55%, rgba(244,241,236,0) 100%)",
          }}
        />
        {/* Phones: the video is a band above the copy, so the headline never sits on the speaker's face. */}
        <div
          className="absolute inset-0 sm:hidden"
          style={{ background: "linear-gradient(180deg, rgba(244,241,236,0) 36%, #f4f1ec 56%)" }}
        />
      </div>

      <button
        type="button"
        onClick={toggle}
        aria-label={label}
        className="absolute top-4 right-4 z-20 inline-flex h-11 items-center gap-2 rounded-full bg-white/90 px-4 text-[12.5px] font-[520] text-[#067577] shadow-[0_2px_10px_rgba(15,23,42,0.08)] backdrop-blur-xs transition hover:bg-white sm:top-6 sm:right-6"
      >
        <span aria-hidden="true" className="inline-flex h-3 w-3 items-center justify-center">
          {playing ? (
            <svg viewBox="0 0 12 12" className="h-3 w-3" fill="currentColor">
              <rect x="2" y="1.5" width="2.6" height="9" rx="0.6" />
              <rect x="7.4" y="1.5" width="2.6" height="9" rx="0.6" />
            </svg>
          ) : (
            <svg viewBox="0 0 12 12" className="h-3 w-3" fill="currentColor">
              <path d="M3 1.6v8.8a.6.6 0 0 0 .9.5l7-4.4a.6.6 0 0 0 0-1L3.9 1.1a.6.6 0 0 0-.9.5Z" />
            </svg>
          )}
        </span>
        <span>{text}</span>
      </button>
    </>
  );
}
