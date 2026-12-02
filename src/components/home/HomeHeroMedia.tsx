"use client";

import { useEffect, useRef, useState } from "react";
import { preload } from "react-dom";
import { Volume2, VolumeX } from "lucide-react";
import { HomeHeroCanvas } from "@/components/home/HomeHeroCanvas";
import { usePortal } from "@/components/layout/PortalProvider";

export const HERO_VIDEO = {
  src: "/media/hero/welcome.mp4",
  webm: "/media/hero/welcome.webm",
  poster: "/media/hero/welcome-poster.webp",
  width: 1280,
  height: 568,
  captions: {
    id: "/media/hero/welcome-id.vtt",
    en: "/media/hero/welcome-en.vtt",
  },
} as const;

type Connection = { saveData?: boolean; effectiveType?: string };

function readActiveCueText(track: TextTrack): string {
  const cues = track.activeCues;
  if (!cues || cues.length === 0) return "";
  const lines: string[] = [];
  for (let i = 0; i < cues.length; i += 1) {
    const cue = cues[i];
    if (cue && "text" in cue && typeof cue.text === "string" && cue.text.trim()) {
      lines.push(cue.text.trim());
    }
  }
  return lines.join(" ");
}

/**
 * Background of the homepage hero: the welcome video (muted by default, inline, looping) with its
 * first frame as poster, the Three.js light layer, the scrims that keep copy readable, and
 * synchronized WebVTT captions when the visitor turns sound on. Playback starts from JS only when
 * motion is allowed and the visitor is not saving data, pauses off screen, and always exposes
 * pause/play (WCAG 2.2.2) and sound/mute controls.
 */
export function HomeHeroMedia() {
  preload(HERO_VIDEO.poster, { as: "image", fetchPriority: "high" });
  const video = useRef<HTMLVideoElement | null>(null);
  const userPaused = useRef(false);
  const userMuted = useRef(true);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [activeCaption, setActiveCaption] = useState("");
  const { locale } = usePortal();
  const isEn = locale === "en";
  const copy = isEn
    ? {
        pause: ["Pause", "Pause welcome video"],
        play: ["Play", "Play welcome video"],
        unmute: ["Sound", "Unmute welcome video"],
        mute: ["Mute", "Mute welcome video"],
      }
    : {
        pause: ["Jeda", "Jeda video sambutan"],
        play: ["Putar", "Putar video sambutan"],
        unmute: ["Suara", "Nyalakan suara video sambutan"],
        mute: ["Bisukan", "Bisukan video sambutan"],
      };
  const [text, label] = playing ? copy.pause : copy.play;
  const [soundText, soundLabel] = muted ? copy.unmute : copy.mute;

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
        v.muted = userMuted.current;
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

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    const tracks = Array.from(v.textTracks);
    if (muted) {
      for (const track of tracks) {
        track.mode = "disabled";
      }
      setActiveCaption("");
      return;
    }

    let activeTrack: TextTrack | undefined;
    for (const track of tracks) {
      if (track.language === locale) {
        track.mode = "hidden";
        activeTrack = track;
      } else {
        track.mode = "disabled";
      }
    }

    if (!activeTrack) {
      setActiveCaption("");
      return;
    }

    const syncCaption = () => {
      setActiveCaption(readActiveCueText(activeTrack));
    };
    syncCaption();
    activeTrack.addEventListener("cuechange", syncCaption);
    return () => {
      activeTrack.removeEventListener("cuechange", syncCaption);
      activeTrack.mode = "disabled";
    };
  }, [locale, muted]);

  const toggle = () => {
    const v = video.current;
    if (!v) return;
    if (v.paused) {
      userPaused.current = false;
      v.muted = userMuted.current;
      v.preload = "auto";
      void v.play().catch(() => setPlaying(false));
    } else {
      userPaused.current = true;
      v.pause();
    }
  };

  const toggleMute = () => {
    const v = video.current;
    if (!v) return;
    if (userMuted.current) {
      userMuted.current = false;
      v.muted = false;
      setMuted(false);
      if (v.paused) {
        userPaused.current = false;
        v.preload = "auto";
        void v.play().catch(() => setPlaying(false));
      }
    } else {
      userMuted.current = true;
      v.muted = true;
      setMuted(true);
      setActiveCaption("");
    }
  };

  return (
    <>
      <div
        data-hero-media
        className="pointer-events-none absolute inset-x-0 top-0 h-[clamp(240px,34svh,290px)] overflow-hidden sm:inset-0 sm:h-full"
      >
        <div data-hero-parallax className="absolute inset-x-0 -top-[4%] -bottom-[4%]">
          <div data-hero-settle className="absolute inset-0 [transform:scale(1.02)] motion-reduce:[transform:none]">
            <video
              ref={video}
              poster={HERO_VIDEO.poster}
              width={HERO_VIDEO.width}
              height={HERO_VIDEO.height}
              muted
              loop
              playsInline
              preload="none"
              disablePictureInPicture
              disableRemotePlayback
              aria-hidden={muted}
              tabIndex={-1}
              className="h-full w-full object-cover object-[66%_20%] sm:object-[32%_22%] lg:object-[50%_20%]"
            >
              <source src={HERO_VIDEO.webm} type="video/webm" />
              <source src={HERO_VIDEO.src} type="video/mp4" />
              <track
                kind="captions"
                src={HERO_VIDEO.captions.id}
                srcLang="id"
                label="Bahasa Indonesia"
              />
              <track
                kind="captions"
                src={HERO_VIDEO.captions.en}
                srcLang="en"
                label="English"
              />
            </video>
          </div>
        </div>
        <div data-hero-canvas className="absolute inset-0">
          <HomeHeroCanvas />
        </div>
        {/* 640 px and up: subtle dark lighting veil (tunable via --hero-dark-top / --hero-dark-mid) + extended bottom gradient melting seamlessly into pure #ffffff. */}
        <div
          data-hero-lighting-veil
          className="pointer-events-none absolute inset-0 hidden sm:block"
          style={{
            background:
              "linear-gradient(180deg, rgba(15,23,42,var(--hero-dark-top,0.26)) 0%, rgba(15,23,42,var(--hero-dark-mid,0.14)) 56%, rgba(255,255,255,0) 64%, rgba(255,255,255,0.42) 78%, rgba(255,255,255,0.88) 91%, #ffffff 100%)",
          }}
        />
        {/* 640 px and up: left editorial darkening scrim behind white headline, tapering off over the speaker. */}
        <div
          className="pointer-events-none absolute inset-0 hidden sm:block"
          style={{
            background:
              "linear-gradient(90deg, rgba(15,23,42,var(--hero-dark-left,0.44)) 0%, rgba(15,23,42,0.20) 36%, rgba(15,23,42,0) 60%)",
          }}
        />
        {/* Phones: smooth dissolve into pure white #ffffff below the mobile video band. */}
        <div
          className="pointer-events-none absolute inset-0 sm:hidden"
          style={{
            background:
              "linear-gradient(180deg, rgba(15,23,42,0.18) 0%, rgba(15,23,42,0.12) 55%, rgba(255,255,255,0.92) 86%, #ffffff 100%)",
          }}
        />
      </div>

      <div className="absolute top-3 right-3 z-20 flex items-center gap-1.5 sm:top-6 sm:right-6 sm:gap-2">
        <button
          type="button"
          onClick={toggleMute}
          aria-pressed={!muted}
          aria-label={soundLabel}
          className="inline-flex h-11 items-center gap-1.5 rounded-full bg-white/90 px-3 text-[12px] font-[520] text-[#067577] shadow-[0_2px_10px_rgba(15,23,42,0.12)] backdrop-blur-xs transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#067577] sm:gap-2 sm:px-4 sm:text-[12.5px]"
        >
          {muted ? (
            <VolumeX className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          ) : (
            <Volume2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          )}
          <span>{soundText}</span>
        </button>

        <button
          type="button"
          onClick={toggle}
          aria-label={label}
          className="inline-flex h-11 items-center gap-1.5 rounded-full bg-white/90 px-3 text-[12px] font-[520] text-[#067577] shadow-[0_2px_10px_rgba(15,23,42,0.12)] backdrop-blur-xs transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#067577] sm:gap-2 sm:px-4 sm:text-[12.5px]"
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
      </div>

      <div
        data-hero-caption
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className="pointer-events-none absolute top-18 right-4 left-4 z-20 flex justify-end sm:top-20 sm:right-6 sm:left-auto"
      >
        {!muted && activeCaption ? (
          <p className="max-w-md rounded-lg bg-[#0f172a]/85 px-3.5 py-2 text-right text-[12.5px] leading-snug text-white shadow-md backdrop-blur-xs">
            {activeCaption}
          </p>
        ) : null}
      </div>
    </>
  );
}
