"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

// A dot that trails the pointer and grows into a label over anything with data-cursor="…". Fine pointers only.
export default function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");

  useGSAP(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const el = ref.current!;
    el.classList.add("is-on");
    const x = gsap.quickTo(el, "x", { duration: 0.35, ease: "power3" });
    const y = gsap.quickTo(el, "y", { duration: 0.35, ease: "power3" });
    const move = (e: PointerEvent) => {
      x(e.clientX);
      y(e.clientY);
      const t = (e.target as HTMLElement | null)?.closest?.("[data-cursor], a, button") as HTMLElement | null;
      const l = t?.dataset.cursor ?? "";
      setLabel(l);
      el.classList.toggle("is-hover", !!t);
    };
    const leave = () => el.classList.remove("is-on");
    const enter = () => el.classList.add("is-on");
    window.addEventListener("pointermove", move);
    document.addEventListener("pointerleave", leave);
    document.addEventListener("pointerenter", enter);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
      document.removeEventListener("pointerenter", enter);
    };
  });

  return (
    <div ref={ref} className={`cursor ${label ? "has-label" : ""}`} aria-hidden>
      <span className="cursor__label">{label}</span>
    </div>
  );
}
