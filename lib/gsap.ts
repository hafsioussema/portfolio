"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

// The only place plugins get registered.
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
  // Mobile URL-bar show/hide resizes the viewport; don't recalc pins for it.
  ScrollTrigger.config({ ignoreMobileResize: true });
}

export { gsap, ScrollTrigger, SplitText, useGSAP };

export const reducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Fires once the preloader has finished (or immediately if it already has). */
export function onLoaded(cb: () => void) {
  if ((window as Window & { __loaded?: boolean }).__loaded) return cb();
  window.addEventListener("app:loaded", cb, { once: true });
}
