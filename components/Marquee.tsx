"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP, reducedMotion } from "@/lib/gsap";

// An endless strip of the tools I ship with. Scrolling speeds it up and flips its direction.
export default function Marquee({ items }: { items: string[] }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (reducedMotion()) return;
      const rows = gsap.utils.toArray<HTMLElement>(".marquee__row", root.current);
      const loops = rows.map((row, i) =>
        gsap.fromTo(row, { xPercent: i % 2 ? -50 : 0 }, { xPercent: i % 2 ? 0 : -50, duration: 38 + i * 6, ease: "none", repeat: -1 }),
      );
      let dir = 1;
      let settle: gsap.core.Tween | undefined;
      ScrollTrigger.create({
        trigger: root.current,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          dir = self.direction;
          const boost = 1 + Math.min(Math.abs(self.getVelocity()) / 400, 5);
          loops.forEach((l) => gsap.to(l, { timeScale: dir * boost, duration: 0.25, overwrite: true }));
          settle?.kill();
          settle = gsap.delayedCall(0.3, () => loops.forEach((l) => gsap.to(l, { timeScale: dir, duration: 1.2, overwrite: true })));
        },
      });
    },
    { scope: root },
  );

  const strip = (key: string, outline: boolean) => (
    <div className={`marquee__row ${outline ? "is-outline" : ""}`} key={key} aria-hidden>
      {[0, 1].map((dup) => (
        <span className="marquee__set" key={dup}>
          {items.map((it) => (
            <span className="marquee__item" key={it}>
              {it}
              <svg viewBox="0 0 24 24" className="marquee__star">
                <path d="M12 0l2.6 8.4L24 12l-9.4 3.6L12 24l-2.6-8.4L0 12l9.4-3.6Z" />
              </svg>
            </span>
          ))}
        </span>
      ))}
    </div>
  );

  return (
    <div className="marquee" ref={root}>
      <p className="sr-only">{items.join(", ")}</p>
      {strip("a", false)}
      {strip("b", true)}
    </div>
  );
}
