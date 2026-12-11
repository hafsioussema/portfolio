"use client";

import { useRef } from "react";
import { gsap, useGSAP, reducedMotion } from "@/lib/gsap";
import { useReveal } from "@/lib/reveal";
import type { Content } from "@/lib/content";

export default function Process({ c }: { c: Content["process"] }) {
  const root = useRef<HTMLElement>(null);
  useReveal(root);

  useGSAP(
    () => {
      if (reducedMotion()) return;
      gsap.fromTo(".process__line i", { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: ".process__steps", start: "top 75%", end: "bottom 55%", scrub: true } });
      gsap.utils.toArray<HTMLElement>(".step", root.current).forEach((el, i) =>
        gsap.from(el, { y: 60, autoAlpha: 0, duration: 1.1, ease: "expo.out", delay: i * 0.08, scrollTrigger: { trigger: ".process__steps", start: "top 78%", once: true } }),
      );
    },
    { scope: root },
  );

  return (
    <section className="process" id="process" ref={root}>
      <div className="section-head">
        <p className="label mono">(03) {c.label}</p>
        <h2 className="h2" data-split>
          {c.title}
        </h2>
      </div>
      <div className="process__line" aria-hidden>
        <i />
      </div>
      <ol className="process__steps">
        {c.steps.map((s, i) => (
          <li className="step" key={s.title}>
            <span className="step__num">{String(i + 1).padStart(2, "0")}</span>
            <span className="step__when mono">{s.when}</span>
            <h3 className="step__title">{s.title}</h3>
            <p>{s.text}</p>
          </li>
        ))}
      </ol>
      <ul className="process__promises" data-fade>
        {c.promises.map((p) => (
          <li key={p}>
            <svg viewBox="0 0 20 20" aria-hidden>
              <path d="M4 10.5 8 14.5 16 5.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {p}
          </li>
        ))}
      </ul>
    </section>
  );
}
