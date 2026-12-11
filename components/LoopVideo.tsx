"use client";

import { useEffect, useRef } from "react";
import { reducedMotion } from "@/lib/gsap";

type Props = {
  name: string; // file stem in /public/media
  className?: string;
  loop?: boolean;
  onEnded?: () => void;
  onProgress?: (p: number) => void;
  label?: string;
};

// Muted, inline, lazy: downloads nothing until it scrolls near the viewport,
// plays while visible, pauses when not. Respects reduced motion (poster only, tap to play).
export default function LoopVideo({ name, className, loop = true, onEnded, onProgress, label }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const cb = useRef({ onEnded, onProgress });
  cb.current = { onEnded, onProgress };

  useEffect(() => {
    const v = ref.current!;
    const still = reducedMotion();
    let raf = 0;
    const tick = () => {
      if (v.duration) cb.current.onProgress?.(v.currentTime / v.duration);
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !still) v.play().catch(() => {});
        else v.pause();
      },
      { rootMargin: "120px", threshold: 0.15 },
    );
    io.observe(v);
    const onPlay = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(tick);
    };
    const onPause = () => cancelAnimationFrame(raf);
    const ended = () => cb.current.onEnded?.();
    v.addEventListener("play", onPlay);
    v.addEventListener("pause", onPause);
    v.addEventListener("ended", ended);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      v.removeEventListener("play", onPlay);
      v.removeEventListener("pause", onPause);
      v.removeEventListener("ended", ended);
    };
  }, []);

  return (
    <video
      ref={ref}
      className={`vid ${className ?? ""}`}
      src={`/media/${name}.mp4`}
      poster={`/media/${name}.jpg`}
      muted
      playsInline
      loop={loop}
      preload="none"
      aria-label={label}
      onClick={(e) => {
        const v = e.currentTarget;
        if (v.paused) v.play().catch(() => {});
      }}
    />
  );
}
