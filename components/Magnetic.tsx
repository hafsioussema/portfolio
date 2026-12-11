"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

// Pulls its child toward the cursor (max ~12px), springs back on leave. Fine pointers only.
export default function Magnetic({ children, strength = 0.25 }: { children: React.ReactNode; strength?: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    const el = ref.current!;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const x = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3" });
    const y = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3" });
    const move = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      x(gsap.utils.clamp(-12, 12, (e.clientX - r.left - r.width / 2) * strength));
      y(gsap.utils.clamp(-12, 12, (e.clientY - r.top - r.height / 2) * strength));
    };
    const leave = () => gsap.to(el, { x: 0, y: 0, duration: 0.9, ease: "elastic.out(1, 0.4)" });
    el.addEventListener("mousemove", move);
    el.addEventListener("mouseleave", leave);
    return () => {
      el.removeEventListener("mousemove", move);
      el.removeEventListener("mouseleave", leave);
    };
  });

  return (
    <span ref={ref} className="magnetic">
      {children}
    </span>
  );
}
