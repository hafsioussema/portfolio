"use client";

import { useRef } from "react";
import { gsap, useGSAP, reducedMotion } from "@/lib/gsap";
import type { Content } from "@/lib/content";

export default function Stats({ c }: { c: Content["stats"] }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (reducedMotion()) return;
      gsap.utils.toArray<HTMLElement>(".stat", root.current).forEach((el, i) => {
        const num = el.querySelector<HTMLElement>(".stat__num b")!;
        const end = Number(num.dataset.value);
        const obj = { v: 0 };
        gsap.from(el, { y: 50, autoAlpha: 0, duration: 1.2, ease: "expo.out", delay: i * 0.08, scrollTrigger: { trigger: root.current, start: "top 80%", once: true } });
        gsap.to(obj, {
          v: end,
          duration: 1.8,
          ease: "power3.out",
          delay: 0.15 + i * 0.08,
          onUpdate: () => (num.textContent = String(Math.round(obj.v))),
          scrollTrigger: { trigger: root.current, start: "top 80%", once: true },
        });
      });
    },
    { scope: root },
  );

  return (
    <section className="stats" ref={root} aria-label={c.label}>
      <p className="label mono">({c.label})</p>
      <ul className="stats__grid">
        {c.items.map((s) => (
          <li className="stat" key={s.label}>
            <span className="stat__num">
              <b data-value={s.value}>{s.value}</b>
              <sup>{s.suffix}</sup>
            </span>
            <span className="stat__label">{s.label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
