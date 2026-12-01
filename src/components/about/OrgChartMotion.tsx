"use client";

import { useEffect, useRef } from "react";

// Plays the organisation-chart build once when it scrolls into view. With reduced motion it
// shows the finished chart (the last frame) instead of playing.
export function OrgChartMotion({ src, label }: { src: string; label: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const showLastFrame = () => {
        video.currentTime = video.duration;
      };
      if (video.readyState >= 1) showLastFrame();
      else video.addEventListener("loadedmetadata", showLastFrame, { once: true });
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        video.play().catch(() => undefined);
      },
      { threshold: 0.4 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={videoRef}
      src={src}
      aria-label={label}
      muted
      playsInline
      preload="metadata"
      className="aspect-video w-full rounded-xl border border-[#e2e8f0] bg-white"
    />
  );
}
